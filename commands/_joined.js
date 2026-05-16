/*CMD
  command: /joined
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

var check_feature = Bot.getProperty("DeviceVerification", "🟢 ON");

if (check_feature == "🔴 OFF") {
  Bot.runCommand("/mainmenu"); 
  return; 
}

// 📄 Phele token lookup generator banate hain
var fake_device_id = btoa(user.telegramid).substring(0, 12); // Temp lock tracking
var is_device_used = Bot.getProperty("device_stored_" + fake_device_id);

// Agar device pehle se use ho chuka hai toh link ke piche 'used' jayega, nahi toh 'new'
var status_param = is_device_used ? "used" : "new";
var webAppUrl = "https://sr-device-verification.tiiny.site?check=" + status_param; 

if (!request.web_app_data) {
  Api.sendMessage({
    text: "🛡️ <b>Device Verification Required!</b>\n\nNiche diye gaye button par click karke security scan poora karein.",
    parse_mode: "html",
    reply_markup: {
      keyboard: [
        [{ text: "🖥️ Start Device Verification", web_app: { url: webAppUrl } }]
      ],
      resize_keyboard: true,
      one_time_keyboard: true
    }
  });
} else {
  var data = JSON.parse(request.web_app_data.data);

  if (data.status === "SUCCESS") {
     // Bot database me real save entry block banayega
     Bot.setProperty("device_stored_" + fake_device_id, user.telegramid, "string");
     
     Api.sendMessage({
        text: "✅ <b>Device Verified!</b> Opening Dashboard...",
        parse_mode: "html",
        reply_markup: { remove_keyboard: true }
     });
     Bot.runCommand("/mainmenu"); // Open dashboard user panel
  } else {
     // HTML ne data me status FAILED bheja hai
     Api.sendMessage({
        text: "❌ <b>Bypass Blocked!</b> Same device detect hone ki wajah se aapka access block kar diya gaya hai.",
        parse_mode: "html",
        reply_markup: { remove_keyboard: true }
     });
  }
}

