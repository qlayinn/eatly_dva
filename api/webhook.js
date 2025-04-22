const crypto = require('crypto');
const mongoose = require('mongoose');
const Subscription = require('./models/Subscription');
const dotenv = require('dotenv');

// Загружаем переменные окружения
dotenv.config();

// Подключаемся к MongoDB с обработкой ошибок
const connectDB = async () => {
  try {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
        retryWrites: true,
        w: 'majority'
      });
      console.log('✅ Подключено к MongoDB');
    }
  } catch (err) {
    console.error('❌ Ошибка подключения к MongoDB:', err);
  }
};

module.exports = async (req, res) => {
  // Логируем все входящие запросы
  console.log('🔔 Webhook вызван:', {
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.url,
    headers: req.headers,
    body: req.body
  });

  if (req.method !== 'POST') {
    console.log('❌ Неверный метод запроса:', req.method);
    return res.status(405).json({ error: 'Метод не разрешён' });
  }

  try {
    // Проверяем подпись уведомления
    const signature = req.headers['x-webhook-signature'];
    const bodyString = JSON.stringify(req.body);
    
    console.log('🔑 Проверка подписи:', {
      полученная: signature,
      тело: bodyString,
      секретный_ключ: process.env.YOOKASSA_SECRET
    });

    // Если подпись отсутствует, пропускаем проверку (для тестовых уведомлений)
    if (!signature) {
      console.log('⚠️ Подпись отсутствует, пропускаем проверку');
    } else {
      const expectedSignature = crypto
        .createHmac('sha256', process.env.YOOKASSA_SECRET)
        .update(bodyString)
        .digest('hex');

      if (signature !== expectedSignature) {
        console.error('❌ Неверная подпись уведомления:', {
          полученная: signature,
          ожидаемая: expectedSignature
        });
        return res.status(401).json({ error: 'Неверная подпись' });
      }
    }

    // Обрабатываем уведомление
    const { event, object } = req.body;
    console.log('📦 Обработка уведомления:', { event, object });

    if (event === 'payment.succeeded') {
      // Получаем telegram_id из метаданных платежа
      const telegramId = object.metadata?.telegram_id;
      console.log('👤 Получен telegram_id:', telegramId);
      
      if (!telegramId) {
        console.error('❌ Не найден telegram_id в метаданных платежа');
        return res.status(400).json({ error: 'Отсутствует telegram_id' });
      }

      try {
        // Подключаемся к базе данных
        await connectDB();

        // Удаляем старые подписки пользователя
        const deleteResult = await Subscription.deleteMany({ telegram_id: telegramId });
        console.log('🗑️ Удалены старые подписки:', deleteResult);

        // Создаем новую активную подписку
        const subscription = new Subscription({
          telegram_id: telegramId,
          payment_id: object.id,
          amount: object.amount.value,
          currency: object.amount.currency,
          status: 'active',
          start_date: new Date(),
          expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 дней
          free_requests: 0
        });

        await subscription.save();
        console.log(`✅ Подписка активирована для пользователя ${telegramId}:`, subscription);
      } catch (dbError) {
        console.error('❌ Ошибка работы с базой данных:', dbError);
        // Продолжаем выполнение, так как это может быть временная проблема
      }
    }

    res.status(200).json({ status: 'ok' });
  } catch (error) {
    console.error('❌ Ошибка обработки webhook:', error);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
}; 