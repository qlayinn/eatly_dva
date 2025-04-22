const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  telegram_id: { type: String, required: true },
  payment_id: { type: String },
  amount: { type: Number },
  currency: { type: String, default: 'RUB' },
  status: { type: String, required: true, enum: ['active', 'none'] },
  start_date: { type: Date },
  expires_at: { type: Date },
  free_requests: { type: Number, default: 3 }, // Количество оставшихся бесплатных запросов
  last_updated: { type: Date, default: Date.now }
}, { 
  timestamps: true,
  autoIndex: false // Отключаем автоматическое создание индексов
});

// Добавляем метод для проверки активной подписки
subscriptionSchema.methods.isActive = function() {
  return this.status === 'active' && this.expires_at > new Date();
};

module.exports = mongoose.model('Subscription', subscriptionSchema); 