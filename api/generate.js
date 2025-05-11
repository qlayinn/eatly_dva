const mongoose = require('mongoose');
const Subscription = require('./models/Subscription');
const dotenv = require('dotenv');

// Загружаем переменные окружения
dotenv.config();

// Подключаемся к MongoDB
mongoose.connect(process.env.MONGODB_URI).catch(err => {
  console.error('❌ Ошибка подключения к MongoDB:', err);
  throw err;
});

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    // Получаем telegram_id из initData
    const { initData, prompt } = req.body;
    if (!initData) {
      return res.status(400).json({ error: 'Отсутствуют данные инициализации' });
    }

    const params = new URLSearchParams(initData);
    const userData = JSON.parse(params.get('user'));
    const telegramId = userData.id;

    // Проверяем подписку
    const subscription = await Subscription.findOne({ 
      telegram_id: telegramId,
      status: 'active',
      expires_at: { $gt: new Date() }
    });

    // Если нет активной подписки, проверяем бесплатные запросы
    if (!subscription) {
      const freeSubscription = await Subscription.findOne({ 
        telegram_id: telegramId,
        status: 'none'
      });

      if (!freeSubscription || freeSubscription.free_requests <= 0) {
        return res.status(403).json({ error: 'No free requests left' });
      }
    }

    // Делаем запрос к Yandex GPT
    const response = await fetch('https://llm.api.cloud.yandex.net/foundationModels/v1/completion', {
      method: 'POST',
      headers: {
        'Authorization': `Api-Key ${process.env.YANDEX_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        modelUri: "gpt://b1gsm04jl50pqk3rc8tk/yandexgpt-lite",
        completionOptions: {
          stream: false,
          temperature: 0.95,
          maxTokens: 100
        },
        messages: [
          { role: "user", text: prompt || "Рандомный увлекательный факт" }
        ]
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Yandex GPT API error: ${JSON.stringify(error)}`);
    }

    const data = await response.json();
    
    // Если запрос успешен и нет активной подписки, уменьшаем счетчик бесплатных запросов
    if (!subscription) {
      await Subscription.findOneAndUpdate(
        { telegram_id: telegramId, status: 'none' },
        { $inc: { free_requests: -1 } },
        { new: true }
      );
    }

    // Извлекаем текст ответа из структуры Yandex GPT
    const result = data.result?.alternatives?.[0]?.message?.text || "Не удалось получить ответ";
    
    res.status(200).json({ result });
  } catch (err) {
    console.error("❌ Yandex GPT error:", err);
    res.status(500).json({ error: err.message || "Generation failed" });
  }
};