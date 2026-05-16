/*CMD
  command: /user-details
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
if (!message) { return; }

// Agar aapne galti se khud link bhej diya ho toh block karein
if (message.startsWith("/user-details")) { return; }

var params = message.trim().split(" ");
var target_id = params[0];
var amount = parseFloat(params[1]);

// 🛡️ SMART FIX: Agar aap galti se +100 ya -100 likhein, toh bot error nahi dega, handle kar lega
if (params[1] && (params[1].startsWith("+") || params[1].startsWith("-"))) {
  amount = parseFloat(params[1].replace("+", ""));
}

// Validation Check
if (!target_id || isNaN(amount)) {
  Bot.sendMessage("⚠️ <b>Format Galat Hai!</b>\n\nAapko user ki Telegram ID aur amount bhejni hogi.\n\n<b>Example:</b>\n<code>8561699291 100</code>", {parse_mode: "html"});
  return;
}

// 👑 SIMULATION TRANSACTION LOGIC
let target_balance = Libs.ResourcesLib.anotherUserRes("balance", target_id);
target_balance.add(amount);

// Admin ko confirmation message
Bot.sendMessage("✅ <b> Transaction Successfully by admin!</b>\n\nUser ID: <code>" + target_id + "</code> CONGRATULATIONS 🎉YOU RECEIVED 💸 <b>₹" + amount + "</b> AMOUNT IS  SUCCESSFULLY CREDITED.", {parse_mode: "html"});

// User ko notification alert
Bot.sendMessageToChatWithId(target_id, "💰 <b>CONGRATULATIONS 🎉YOU RECEIVED 💸!</b>\n\nYOUR ADMIN IS SEND YOU A ✅  <b>₹" + amount + "</b> AMOUNT IS CREDIT SUCCESSFULLY .", {parse_mode: "html"});

// Memory release takki bot free ho jaye
Bot.run({ command: null });

