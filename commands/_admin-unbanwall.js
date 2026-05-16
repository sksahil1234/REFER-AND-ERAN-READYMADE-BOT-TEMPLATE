/*CMD
  command: /admin-unbanwall
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: Enter Wallet ID/Number to Unban

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if(user.telegramid == 6561010416){
  Bot.setProperty("wallet_ban_" + message, "active", "string");
  Bot.sendMessage("🟢 Wallet Address/Number <code>" + message + "</code> has been Unbanned successfully.", {parse_mode: "html"});
}

