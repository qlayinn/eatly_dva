const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const connectDB = require('./mongodb');

const generate = require('./generate.js');
const payment = require('./payment.js');
const checkSubscription = require('./check-subscription.js');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

app.use(cors());
app.use(bodyParser.json());

// Добавляем префикс /api для всех маршрутов
const router = express.Router();
router.post('/generate', generate);
router.post('/payment', payment);
router.post('/check-subscription', checkSubscription);
app.use('/api', router);

app.use(express.static('public'));

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});