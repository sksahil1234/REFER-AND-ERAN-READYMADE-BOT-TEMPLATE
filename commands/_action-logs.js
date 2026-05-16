/*CMD
  command: /action-logs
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
  var stat = Libs.ResourcesLib.anotherChatRes("status", "global").value();
  Bot.sendMessage("📈 <b>Live Bot Users:</b> " + stat + " Users\n⚡ <b>System Logs:</b> All systems operational.", {parse_mode: "html"});
}

