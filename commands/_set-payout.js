/*CMD
  command: /set-payout
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: SEND minimum withdrawal amount 

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (user.telegramid == 6561010416) {
  if (!message || message.startsWith("/")) {
    Bot.sendMessage("✏️ <b>Send Min and Max limit separated by space (Example: 10 15):</b>", {parse_mode: "html"});
    Bot.run({ command: "/set-payout" });
    return;
  }
  
  var res = message.split(" ");
  if (res.length >= 2) {
    Bot.setProperty("MinWithdraw", res[0], "string");
    Bot.setProperty("MaxWithdraw", res[1], "string");
    Bot.sendMessage("✅ Limits Updated!\nMin: ₹" + res[0] + "\nMax: ₹" + res[1]);
    Bot.runCommand("/adminhelp");
  } else {
    Bot.sendMessage("❌ Error: Please provide both min and max limits separated by space.");
  }
}

