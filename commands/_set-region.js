/*CMD
  command: /set-region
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
  var current = Bot.getProperty("AllowedRegion", "🌍 Global");
  var next = (current == "🌍 Global") ? "🇮🇳 India" : "🌍 Global";
  Bot.setProperty("AllowedRegion", next, "string");
  
  Bot.runCommand("/adminhelp");
}

