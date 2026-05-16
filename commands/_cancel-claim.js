/*CMD
  command: /cancel-claim
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// 1. Loading circle saaf karne ke liye
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "🛑 Input Cancelled!"
});

// 2. CRITICAL FIX: User ka automatic waiting status todne ke liye null command run karenge
Bot.run({
  command: null
});

// 3. User ko confirm karna aur automatic start command run karna
Bot.sendMessage("🏁 <b>Gift Code input cancel kar diya gaya hai.</b>", {parse_mode: "html"});
Bot.runCommand("/start"); 

