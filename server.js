const express = require('express');
const TelegramBot = require('node-telegram-bot-api');

const app = express();
const PORT = process.env.PORT || 3000;

// Bot token (BotFather se mila – config var me daal dena)
const TOKEN = process.env.TELEGRAM_TOKEN;

if (!TOKEN) {
  console.log("TELEGRAM_TOKEN config var nahi mila! Bot nahi chalega.");
  process.exit(1);
}

const bot = new TelegramBot(TOKEN, { polling: true });

// Tera latest live player URL (m3u8 wala HTML page)
const LIVE_PLAYER_URL = 'https://resonance-live.onrender.com/live.html';  // ← Yahan apna live player URL daal (jo maine pehle diya tha)

// Bot commands
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 
    'Welcome to Resonance Live Bot! 📺\n' +
    'Yakeen NEET Hindi 2026 ke liye live class join karo.\n\n' +
    'Commands:\n/live - Live class link lo\n/help - Help\n\n' +
    'Token daal ke join karo (daily fresh token chahiye).'
  );
});

bot.onText(/\/live/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 
    'Live Class Link (Yakeen NEET Hindi 2026):\n' +
    LIVE_PLAYER_URL + '\n\n' +
    'Is link pe jaake video play karo.\n' +
    'Agar token maang raha toh daily fresh token daal dena (PW se nikaal).'
  );
});

bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 
    'Help:\n' +
    '/start - Shuru karo\n' +
    '/live - Live link lo\n' +
    'Bot 24/7 chal raha hai – daily live class ke liye /live use karo.'
  );
});

// Express server (Render pe 24/7 chalane ke liye)
app.get('/', (req, res) => {
  res.send('Resonance Live Bot chal raha hai! Telegram pe @ResonanceLiveBot try karo.');
});

app.listen(PORT, () => {
  console.log(`Bot + Server chal raha hai port ${PORT} pe`);
});
