/*CMD
  command: /toggle-whole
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

if (user.telegramid == 6561010416) {
  var current = Bot.getProperty("WholeAmount", "🟢 ON");
  var next = (current == "🟢 ON") ? "🔴 OFF" : "🟢 ON";
  Bot.setProperty("WholeAmount", next, "string");
  Bot.runCommand("/adminhelp");
}

