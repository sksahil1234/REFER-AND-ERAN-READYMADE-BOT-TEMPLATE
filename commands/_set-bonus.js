/*CMD
  command: /set-bonus
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: Send new max daily bonus value (Example: 4):

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (user.telegramid == 6561010416) {
  Bot.setProperty("DailyBonus", message, "string");
  Bot.sendMessage("✅ Daily Bonus limit updated to: " + message);
  Bot.runCommand("/adminhelp");
}

