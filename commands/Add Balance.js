/*CMD
  command: Add Balance
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (user.telegramid != "6561010416") { return; }

// Background ka har stuck loop pehle khatam karein
Bot.run({ command: null });

Bot.sendMessage("👤 <b>Send User Telegram ID & Amount:</b>\n\nNiche diye gaye format mein detail bhejiye:\n<code>USER_ID AMOUNT</code>\n\n<i>Example: <code>8561699291 100</code></i>", {parse_mode: "html"});

// Agla message direct niche wali command par bhej rahe hain
Bot.run({ command: "/user-details" });

