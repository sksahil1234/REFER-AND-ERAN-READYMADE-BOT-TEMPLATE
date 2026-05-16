/*CMD
  command: /toggle-with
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
  var status = Bot.getProperty("WithdrawStatus", "🟢 ON");
  var new_status = (status == "🟢 ON") ? "🔴 OFF" : "🟢 ON";
  Bot.setProperty("WithdrawStatus", new_status, "string");
  
  Bot.runCommand("/adminhelp");
}

