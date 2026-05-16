/*CMD
  command: Bot: 🟢 ON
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

if (user.telegramid != "6561010416") { return; }
Bot.run({ command: null });

var current_status = Bot.getProperty("bot_status", "ON");

if (current_status == "ON") {
  Bot.setProperty("bot_status", "OFF", "string");
  Bot.sendMessage("🔴 <b>Bot Under Maintenance!</b> Ab koi bhi normal user bot use nahi kar payega.", {parse_mode: "html"});
} else {
  Bot.setProperty("bot_status", "ON", "string");
  Bot.sendMessage("🟢 <b>Bot is Now LIVE!</b> Saare users bot normal use kar sakte hain.", {parse_mode: "html"});
}

