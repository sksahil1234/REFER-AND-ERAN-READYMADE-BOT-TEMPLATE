/*CMD
  command: /set-payout-ch
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: Enter new Payout Channel username with @ (Example: @SR_TECHNOLOGY_LTD1):

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (user.telegramid == 6561010416) {
  Bot.setProperty("PayoutChannel", message, "string");
  Bot.sendMessage("✅ Public Payout Channel successfully changed to: " + message);
  Bot.runCommand("/adminhelp"); // Panel ko refresh karega naye naam ke sath
}

