/*CMD
  command: /toggle-device-verify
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

if (user.telegramid != 6561010416) { return; }

var current_verify = Bot.getProperty("DeviceVerification", "🟢 ON");

if (current_verify == "🟢 ON") {
  Bot.setProperty("DeviceVerification", "🔴 OFF", "string");
  Bot.sendMessage("⚠️ <b>Device Verification feature ko OFF kar diya gaya hai!</b>\nAb users bina link open kiye direct join kar payenge.", {parse_mode: "html"});
} else {
  Bot.setProperty("DeviceVerification", "🟢 ON", "string");
  Bot.sendMessage("✅ <b>Device Verification feature ko ON kar diya gaya hai!</b>", {parse_mode: "html"});
}

Bot.runCommand("/adminhelp"); // Dashboard wapas open karne ke liye

