/*CMD
  command: /execute-add-balance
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

// Input text ko saaf karke check karna
var clean_msg = message.trim();
var params = clean_msg.split(" ");
var target_user_id = params[0];
var amount_change = parseFloat(params[1]);

if (!target_user_id || isNaN(amount_change)) {
  Bot.sendMessage("❌ <b>Format Galat Hai!</b>\n\nKripya sahi se bhejien:\n<code>ID AMOUNT</code>\nExample: <code>8561699291 100</code>", {parse_mode: "html"});
  return;
}

// Balance resource library call
let target_balance = Libs.ResourcesLib.anotherUserRes("balance", target_user_id);
target_balance.add(amount_change);

// Admin Confirmation
Bot.sendMessage("✅ <b>Transaction Success!</b>\n\nUser ID: <code>" + target_user_id + "</code> ke account mein <b>₹" + amount_change + "</b> successfully credit/debit ho gaye hain.", {parse_mode: "html"});

// User Notification
Bot.sendMessageToChatWithId(target_user_id, "💰 <b>Wallet Update!</b>\n\nAdmin dwara aapke wallet mein <b>₹" + amount_change + "</b> ka badlav kiya gaya hai.", {parse_mode: "html"});

// Hook release to clear memory
Bot.run({ command: null });

