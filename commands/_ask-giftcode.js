/*CMD
  command: /ask-giftcode
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: ENTER YOUR UNIQUE GIFT CODE 🧧

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// 1. Loading circular status ko clear karne ke liye
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "🎫 Opening Gift Code Input..."
});

// 2. background waiting structure ko pehle run karte hain taaki ye input lock kare
Bot.run({
  command: "/claim",
  options: { status: "waiting_for_code" }
});

// 3. Ab button bhejenge, isse button ENTER YOUR UNIQUE GIFT CODE ke saath hi instant dikhega
Api.sendMessage({
  text: "ENTER YOUR UNIQUE GIFT CODE 🎫", 
  parse_mode: "html",
  reply_markup: {
    inline_keyboard: [
      [{ text: "❌ Cancel", callback_data: "/cancel-claim" }]
    ]
  }
});

