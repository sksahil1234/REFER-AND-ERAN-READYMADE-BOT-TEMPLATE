/*CMD
  command: /claim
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

// Command Name: /claim
// BJS Mode: ON

if (!message) { return; }

// 🛡️ PROTECTION LAYER: Agar user ne text ki jagah cancel button par click kar diya ho
if (message.startsWith("/cancel-claim")) {
  return; // Yeh command aage execute nahi hogi, 'Invalid Code' aana band!
}

// ---- Iske niche aapka baaki ka poora photo aur balance wala code waisa ka waisa hi rahega ----
var user_code = message.trim().toUpperCase();
// ... aapka baaki ka code database checking wala ...
// Command Name: /claim
// BJS Mode: ON

if (!message) { return; }

// 🛡️ CRITICAL CHECK: Agar user ne code likhne ke bajaye Cancel button daba diya hai
if (message.startsWith("/cancel-claim")) {
  return; // Yeh command yahan ruk jayegi, 'Invalid Code' ka error nahi aayega!
}

// User ke code ko clean aur CAPITAL karte hain
var user_code = message.trim().toUpperCase();

// Database variables cross-checking
var code_exists = Bot.getProperty("gift_code_status_" + user_code);
var code_paisa = Bot.getProperty("gift_code_val_" + user_code);

if (code_exists == "active") {
  
  // Double claim protection checks
  var already_claimed = User.getProperty("claimed_code_" + user_code);
  if (already_claimed) {
    Bot.sendMessage("❌ <b>Aap yeh gift code pehle hi claim kar chuke hain!</b>", {parse_mode: "html"});
    return;
  }

  // Balance resources increment layers
  var balance = Libs.ResourcesLib.userRes("balance");
  var claimed_amount = parseFloat(code_paisa);
  balance.add(claimed_amount);

  // Lock status to true for this identity account
  User.setProperty("claimed_code_" + user_code, true, "boolean");

  // Updated balance value extraction
  var total_balance = balance.value(); 

  // Username fallback protection scheme
  var user_display_name = "";
  if (user.username) {
     user_display_name = "@" + user.username;
  } else {
     user_display_name = user.first_name;
  }

  // Exact Text Caption Format mapping your structure
  var caption_text = "🏆 <b>" + user_display_name + "</b> You have successfully claimed a Gift Code <b>₹" + claimed_amount + "</b> !\n\n" +
                     "🎉 Check your 💰 Balance updated balance. <b>₹" + total_balance + "</b>\n\n" +
                     "Eran daily gift code more from this official channel 👇\n" +
                     "https://t.me/+Uf2SVKfZtEJkOWNl";

  // Directly direct URL based image structure
  var photo_url = "https://telegra.ph/file/8b85b6870c8998df00065.jpg"; 

  try {
    Api.sendPhoto({
      photo: photo_url,
      caption: caption_text,
      parse_mode: "html"
    });
  } catch (err) {
    Api.sendMessage({
      text: caption_text,
      parse_mode: "html"
    });
  }

} else {
  // Agar code sachi mein galat dala hai tabhi ye result aayega
  Bot.sendMessage("❌ <b>Invalid Code!</b> Yeh gift code galat hai ya expire ho chuka hai.", {parse_mode: "html"});
}

