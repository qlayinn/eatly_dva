const crypto = require('crypto');
const mongoose = require('mongoose');
const Subscription = require('../models/Subscription');
const dotenv = require('dotenv');

// Загружаем переменные окружения
dotenv.config();

// Проверяем наличие всех необходимых переменных окружения
const requiredEnvVars = ['MONGODB_URI', 'YOOKASSA_SHOP_ID', 'YOOKASSA_SECRET'];
const missingEnvVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingEnvVars.length > 0) {
  console.error('❌ Отсутствуют следующие переменные окружения:', missingEnvVars.join(', '));
  throw new Error(`Отсутствуют следующие переменные окружения: ${missingEnvVars.join(', ')}`);
}

// Подключаемся к MongoDB
mongoose.connect(process.env.MONGODB_URI).catch(err => {
  console.error('❌ Ошибка подключения к MongoDB:', err);
  throw err;
});

const MAX_RETRIES = 3;
const RETRY_DELAY = 1000;

async function makePaymentRequest(shopId, secretKey, paymentData, retryCount = 0) {
  try {
    const response = await fetch('https://api.yookassa.ru/v3/payments', {
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' + Buffer.from(`${shopId}:${secretKey}`).toString('base64'),
        'Content-Type': 'application/json',
        'Idempotence-Key': crypto.randomUUID(),
      },
      body: JSON.stringify(paymentData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`YooKassa API error: ${JSON.stringify(errorData)}`);
    }

    return await response.json();
  } catch (error) {
    if (retryCount < MAX_RETRIES) {
      console.log(`🔄 Повторная попытка ${retryCount + 1}/${MAX_RETRIES}`);
      await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
      return makePaymentRequest(shopId, secretKey, paymentData, retryCount + 1);
    }
    throw error;
  }
}

module.exports = async (req, res) => {
  console.log('📦 Получен запрос на создание платежа:', {
    body: req.body,
    headers: req.headers
  });

  if (req.method !== 'POST') {
    console.log('❌ Неверный метод запроса:', req.method);
    return res.status(405).json({ error: 'Метод не разрешён' });
  }

  const shopId = process.env.YOOKASSA_SHOP_ID;
  const secretKey = process.env.YOOKASSA_SECRET;

  if (!shopId || !secretKey) {
    console.error('❌ Отсутствуют credentials для ЮKassa');
    return res.status(500).json({ error: 'YOOKASSA credentials not set in environment' });
  }

  try {
    const paymentData = {
      amount: {
        value: '299.00',
        currency: 'RUB'
      },
      confirmation: {
        type: 'redirect',
        return_url: 'https://t.me/eatly_robot?startapp=paid'
      },
      capture: true,
      description: 'Тестовая оплата за GPT-доступ',
      metadata: {
        telegram_id: req.body.telegramId
      }
    };

    console.log('💳 Создание платежа:', {
      paymentData,
      telegramId: req.body.telegramId
    });

    const data = await makePaymentRequest(shopId, secretKey, paymentData);
    console.log('📥 Ответ от ЮKassa:', data);

    const telegramId = req.body.telegramId;

    if (telegramId) {
      try {
        // Просто возвращаем URL для оплаты, не создавая подписку
        res.status(200).json({ 
          confirmation_url: data.confirmation.confirmation_url,
          payment_id: data.id
        });
      } catch (error) {
        console.error('❌ Ошибка при создании платежа:', error);
        throw error;
      }
    }

  } catch (error) {
    console.error("❌ Ошибка на сервере:", error);
    res.status(500).json({ 
      error: 'Серверная ошибка', 
      details: error.message
    });
  }
}; 