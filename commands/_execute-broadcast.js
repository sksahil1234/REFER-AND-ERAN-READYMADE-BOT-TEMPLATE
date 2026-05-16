/*CMD
  command: /execute-broadcast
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

if (!message) { return; }

// Sabhi users ko ek sath background mein message bhejna bina bot crash kiye
Bot.sendMessageToAllPrivateChats("📢 <b>NOTIFICATION FROM ADMIN</b>\n\n" + message);

Bot.sendMessage("🚀 <b>Broadcast Sent Successfully!</b>\n\nSabhi users ko aapka message bhej diya gaya hai.", {parse_mode: "html"});

