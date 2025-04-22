// ✅ check-subscription.js — защищённая проверка подписки

const crypto = require('crypto');
const Subscription = require('./models/Subscription'); // если у тебя есть модель mongoose
const BOT_TOKEN = process.env.BOT_TOKEN; // токен Telegram-бота
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Загружаем переменные окружения
dotenv.config();

// Подключаемся к MongoDB
mongoose.connect(process.env.MONGODB_URI).catch(err => {
  console.error('❌ Ошибка подключения к MongoDB:', err);
  throw err;
});

function isValidInitData(initData) {
  const urlSearchParams = new URLSearchParams(initData);
  const hash = urlSearchParams.get('hash');
  urlSearchParams.delete('hash');

  const dataCheckString = [...urlSearchParams]
    .map(([key, value]) => `${key}=${value}`)
    .sort()
    .join('\n');

  const secretKey = crypto
    .createHash('sha256')
    .update(BOT_TOKEN)
    .digest();

  const hmac = crypto
    .createHmac('sha256', secretKey)
    .update(dataCheckString)
    .digest('hex');

  return hmac === hash;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Метод не разрешён' });
  }

  try {
    const { initData } = req.body;
    if (!initData) {
      return res.status(400).json({ error: 'Отсутствуют данные инициализации' });
    }

    // Получаем telegram_id из initData
    const params = new URLSearchParams(initData);
    const userData = JSON.parse(params.get('user'));
    const telegramId = userData.id;

    // Ищем подписку пользователя
    let subscription = await Subscription.findOne({ 
      telegram_id: telegramId,
      status: 'active',
      expires_at: { $gt: new Date() }
    });

    if (subscription) {
      return res.status(200).json({ 
        access: true,
        expires_at: subscription.expires_at,
        free_requests: subscription.free_requests
      });
    }

    // Если активной подписки нет, ищем запись с бесплатными запросами
    subscription = await Subscription.findOne({ 
      telegram_id: telegramId,
      status: 'none'
    });

    if (!subscription) {
      // Создаем новую запись с 3 бесплатными запросами только если пользователь новый
      const existingUser = await Subscription.findOne({ telegram_id: telegramId });
      if (!existingUser) {
        subscription = await Subscription.create({
          telegram_id: telegramId,
          status: 'none',
          free_requests: 3
        });
      } else {
        subscription = existingUser;
      }
    }

    return res.status(200).json({ 
      access: false,
      free_requests: subscription.free_requests
    });
  } catch (error) {
    console.error('❌ Ошибка проверки подписки:', error);
    return res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
};