/*CMD
  command: /toggle-bot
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

if (user.telegramid == 6561010416) {
  var status = Bot.getProperty("BotStatus", "🟢 ON");
  var new_status = (status == "🟢 ON") ? "🔴 OFF" : "🟢 ON";
  Bot.setProperty("BotStatus", new_status, "string");
  
  // Panel ko automatic refresh karne ke liye
  Bot.runCommand("/adminhelp");
}

