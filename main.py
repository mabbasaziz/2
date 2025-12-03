import os
import logging
from telegram import Update, ReplyKeyboardMarkup, KeyboardButton
from telegram.ext import ApplicationBuilder, ContextTypes, CommandHandler, MessageHandler, filters
import db_helper

# Enable logging
logging.basicConfig(
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    level=logging.INFO
)

# Load configuration from environment variables
# SECURITY WARNING: Don't commit valid tokens to public repositories!
# Set TELEGRAM_BOT_TOKEN in your environment or replace the value below securely.
TOKEN = os.getenv("TELEGRAM_BOT_TOKEN")
ADMIN_ID = os.getenv("ADMIN_ID") # Optional: Restrict edit commands to this user ID

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Sends a welcome message with the custom keyboard."""
    await send_menu(update, "مرحباً بك! اختر من القائمة أدناه:")

async def send_menu(update: Update, text: str):
    """Helper to send a message with the current buttons."""
    buttons_data = db_helper.get_buttons()
    # Create keyboard layout (2 buttons per row)
    keyboard = []
    row = []
    for btn_text, _ in buttons_data:
        row.append(KeyboardButton(btn_text))
        if len(row) == 2:
            keyboard.append(row)
            row = []
    if row:
        keyboard.append(row)

    from telegram import ReplyKeyboardRemove
    reply_markup = ReplyKeyboardMarkup(keyboard, resize_keyboard=True) if keyboard else ReplyKeyboardRemove()

    await update.message.reply_text(text, reply_markup=reply_markup)

async def add_btn(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """
    Adds a new button.
    Usage: /add <button_text> | <response_text>
    """
    user_id = update.effective_user.id
    if ADMIN_ID and str(user_id) != str(ADMIN_ID):
        await update.message.reply_text("عذراً، ليس لديك صلاحية لإضافة أزرار.")
        return

    if not context.args:
        await update.message.reply_text("الاستخدام: /add اسم_الزر | نص_الرد")
        return

    # Join args and split by |
    full_text = " ".join(context.args)
    if "|" not in full_text:
        await update.message.reply_text("الرجاء استخدام الفاصل '|' بين اسم الزر والرد.\nمثال: /add زر1 | هذا رد الزر الأول")
        return

    parts = full_text.split("|", 1)
    btn_text = parts[0].strip()
    response_text = parts[1].strip()

    if not btn_text or not response_text:
        await update.message.reply_text("يجب ألا يكون اسم الزر أو الرد فارغاً.")
        return

    if db_helper.add_button(btn_text, response_text):
        await send_menu(update, f"تم إضافة الزر '{btn_text}' بنجاح!")
    else:
        await update.message.reply_text(f"الزر '{btn_text}' موجود بالفعل.")

async def delete_btn(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """
    Deletes a button.
    Usage: /delete <button_text>
    """
    user_id = update.effective_user.id
    if ADMIN_ID and str(user_id) != str(ADMIN_ID):
        await update.message.reply_text("عذراً، ليس لديك صلاحية لحذف أزرار.")
        return

    if not context.args:
        await update.message.reply_text("الاستخدام: /delete اسم_الزر")
        return

    btn_text = " ".join(context.args).strip()

    if db_helper.delete_button(btn_text):
        await send_menu(update, f"تم حذف الزر '{btn_text}' بنجاح!")
    else:
        await update.message.reply_text(f"الزر '{btn_text}' غير موجود.")

async def handle_message(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Handles text messages and checks if they match a button."""
    text = update.message.text
    response = db_helper.get_response(text)

    if response:
        await update.message.reply_text(response)
    else:
        # If text doesn't match a button, we can ignore it or echo.
        # For this bot, we might just ignore or verify if it's a command handled elsewhere.
        pass

def main():
    if not TOKEN:
        print("Error: TELEGRAM_BOT_TOKEN environment variable not set.")
        return

    # Initialize DB
    db_helper.init_db()

    application = ApplicationBuilder().token(TOKEN).build()

    # Commands
    application.add_handler(CommandHandler("start", start))
    application.add_handler(CommandHandler("add", add_btn))
    application.add_handler(CommandHandler("delete", delete_btn))

    # Messages (filters.TEXT & ~filters.COMMAND ensures we only handle text that isn't a command)
    application.add_handler(MessageHandler(filters.TEXT & (~filters.COMMAND), handle_message))

    print("Bot is running...")
    application.run_polling()

if __name__ == '__main__':
    main()
