/*CMD
  command: /set-tax
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: Send new tax percentage (Example: 5):

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (user.telegramid == 6561010416) {
  Bot.setProperty("WithdrawTax", message, "string");
  Bot.sendMessage("✅ Withdrawal Tax updated to: " + message + "%");
  Bot.runCommand("/adminhelp");
}

