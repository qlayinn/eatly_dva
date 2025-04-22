import os
import logging
from datetime import datetime
from dotenv import load_dotenv
from pymongo import MongoClient
from telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup, ReplyKeyboardMarkup, KeyboardButton
from telegram.ext import Application, CommandHandler, CallbackQueryHandler, ContextTypes, MessageHandler, filters

# Настройка логирования
logging.basicConfig(
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    level=logging.INFO
)
logger = logging.getLogger(__name__)

# Загрузка переменных окружения
load_dotenv()

# URL вашего приложения
APP_URL = "https://eatly-premium.vercel.app"
BOT_USERNAME = "eatly_robot"
# Инициализация MongoDB клиента
try:
    client = MongoClient(os.getenv('MONGODB_URI'), 
                        serverSelectionTimeoutMS=5000,
                        tls=True,
                        tlsAllowInvalidCertificates=True)
    
    # Проверяем список баз данных
    db_list = client.list_database_names()
    logger.info(f"Available databases: {db_list}")
    
    # Подключаемся к базе данных test
    db = client['test']
    logger.info(f"Connected to database: {db.name}")
    
    # Проверяем список коллекций
    collections = db.list_collection_names()
    logger.info(f"Available collections: {collections}")
    
    subscriptions = db.subscriptions
    logger.info("Successfully connected to MongoDB")
    
    # Проверяем наличие тестовой записи
    test_sub = subscriptions.find_one({"telegram_id": "834102576"})
    logger.info(f"Test subscription found: {test_sub}")
    
except Exception as e:
    logger.error(f"Failed to connect to MongoDB: {e}")
    client = None
    db = None
    subscriptions = None

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Обработчик команды /start"""
    # Создаем клавиатуру с основными кнопками
    keyboard = [
        [KeyboardButton("🔍 Проверить подписку")],
        [KeyboardButton("🚀 Открыть приложение")],
        [KeyboardButton("ℹ️ Помощь")]
    ]
    reply_markup = ReplyKeyboardMarkup(keyboard, resize_keyboard=True)
    
    welcome_message = (
        "👋 Привет! Я бот для доступа к GPT через Telegram.\n\n"
        "📱 Используйте кнопки ниже для управления:\n"
        "• 🔍 Проверить подписку - узнать статус вашей подписки\n"
        "• 🚀 Открыть приложение - перейти в веб-приложение\n"
        "• ℹ️ Помощь - получить справку по использованию\n\n"
        "Для начала работы нажмите на кнопку '🚀 Открыть приложение'"
    )
    
    await update.message.reply_text(welcome_message, reply_markup=reply_markup)

async def help_command(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Обработчик команды помощи"""
    help_message = (
        "📚 Справка по использованию бота:\n\n"
        "🔍 Проверить подписку - показывает статус вашей подписки и количество оставшихся дней\n\n"
        "🚀 Открыть приложение - переносит вас в веб-приложение, где вы можете:\n"
        "   • Использовать GPT\n"
        "   • Купить премиум подписку\n"
        "   • Управлять настройками\n\n"
        "ℹ️ Помощь - показывает это сообщение\n\n"
        "Если у вас возникли проблемы, напишите менеджеру - @bubuybu"
    )
    
    await update.message.reply_text(help_message)

async def check_subscription(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Проверка статуса подписки"""
    user_id = str(update.effective_user.id)
    logger.info(f"Checking subscription for user_id: {user_id}")
    
    # Если нет подключения к MongoDB, отправляем сообщение об ошибке
    if subscriptions is None:
        logger.error("MongoDB connection is None")
        await update.message.reply_text(
            "❌ В данный момент сервис недоступен. Пожалуйста, попробуйте позже."
        )
        return
    
    try:
        # Логируем поиск подписки
        logger.info(f"Searching for subscription with telegram_id: {user_id}")
        subscription = subscriptions.find_one({"telegram_id": user_id})
        logger.info(f"Found subscription: {subscription}")
        
        if subscription:
            status = subscription.get("status")
            logger.info(f"Subscription status: {status}")
            
            if status == "active":
                expires_at = subscription.get("expires_at")
                if not expires_at:
                    logger.error(f"No expires_at found for subscription: {subscription}")
                    await update.message.reply_text(
                        "❌ Ошибка в данных подписки. Пожалуйста, обратитесь в поддержку."
                    )
                    return
                    
                days_left = (expires_at - datetime.now()).days
                
                if days_left > 0:
                    message = (
                        "✅ У вас активна премиум подписка\n\n"
                        f"⏳ Осталось дней: {days_left}\n"
                        f"📅 Действует до: {expires_at.strftime('%d.%m.%Y')}\n\n"
                        "🚀 Используйте кнопку ниже, чтобы открыть приложение"
                    )
                else:
                    message = (
                        "❌ Ваша премиум подписка истекла\n\n"
                        "🚀 Используйте кнопку ниже, чтобы продлить подписку"
                    )
            else:
                logger.info(f"Subscription found but status is not active: {status}")
                message = (
                    "❌ У вас нет активной премиум подписки\n\n"
                    "🚀 Используйте кнопку ниже, чтобы приобрести подписку"
                )
        else:
            logger.info(f"No subscription found for user_id: {user_id}")
            message = (
                "❌ У вас нет активной премиум подписки\n\n"
                "🚀 Используйте кнопку ниже, чтобы приобрести подписку"
            )
        
        keyboard = [
            [InlineKeyboardButton("🚀 Открыть приложение", url=f"https://t.me/{BOT_USERNAME}/?startapp={user_id}")],
        ]
        reply_markup = InlineKeyboardMarkup(keyboard)
        
        await update.message.reply_text(message, reply_markup=reply_markup)
    except Exception as e:
        logger.error(f"Error checking subscription: {e}")
        await update.message.reply_text(
            "❌ Произошла ошибка при проверке подписки. Пожалуйста, попробуйте позже."
        )

async def open_app(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Открытие приложения"""
    user_id = str(update.effective_user.id)
    keyboard = [
        [InlineKeyboardButton("🚀 Открыть приложение", url=f"https://t.me/eat_lybot/?startapp={user_id}")],
    ]
    reply_markup = InlineKeyboardMarkup(keyboard)
    
    await update.message.reply_text(
        "Нажмите на кнопку ниже, чтобы открыть приложение:",
        reply_markup=reply_markup
    )

async def handle_message(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Обработчик текстовых сообщений"""
    text = update.message.text
    
    if text == "🔍 Проверить подписку":
        await check_subscription(update, context)
    elif text == "🚀 Открыть приложение":
        await open_app(update, context)
    elif text == "ℹ️ Помощь":
        await help_command(update, context)
    else:
        await update.message.reply_text(
            "Я не понимаю эту команду. Используйте кнопки меню или напишите /help для справки."
        )

def main() -> None:
    """Запуск бота"""
    # Создаем приложение и передаем токен бота
    application = Application.builder().token(os.getenv('TELEGRAM_BOT_TOKEN')).build()

    # Добавляем обработчики команд
    application.add_handler(CommandHandler("start", start))
    application.add_handler(CommandHandler("help", help_command))
    application.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_message))

    # Запускаем бота
    application.run_polling(allowed_updates=Update.ALL_TYPES)

if __name__ == '__main__':
    main() 