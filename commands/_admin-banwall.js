/*CMD
  command: /admin-banwall
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: Enter Wallet ID/Number to Ban

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if(user.telegramid == 6561010416){
  Bot.setProperty("wallet_ban_" + message, "banned", "string");
  Bot.sendMessage("❌ Wallet Address/Number <code>" + message + "</code> has been Banned.", {parse_mode: "html"});
}

