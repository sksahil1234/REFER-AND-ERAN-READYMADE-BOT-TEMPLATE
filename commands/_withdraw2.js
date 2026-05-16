/*CMD
  command: /withdraw2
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

// Wallet Ban checking logic inside /withdraw2
var wallet_check = Bot.getProperty("wallet_ban_" + wallet, "active");
if (wallet_check == "banned") {
  Bot.sendMessage("❌ <b>This Wallet number is banned from transactions!</b> Contact admin.", {parse_mode: "html"});
  return;
}
var maxwith = parseFloat(2) 
var minwith = parseFloat(2) 
var admin_payout_channel = "@SR_TECHNOLOGY_LTD1" // Aapka channel username

let stat = Bot.getProperty("" + user.telegramid + "?Ban")
if (stat == "ban") {
  Bot.sendMessage("*You're Banned From Using The Bot ❌*")
  return
}

var balance = Libs.ResourcesLib.userRes("balance")
var wallet = User.getProperty("wallet")
var amount = parseFloat(message)

function isNumeric(n) {
  return !isNaN(n) && isFinite(n)
}

if (!isNumeric(message)) {
  Bot.sendMessage("*📛 Invalid value. Enter only numeric numbers.*")
  return
}

if (amount < minwith) {
  Bot.sendMessage("_❌ Minimum Withdraw " + minwith + " INR_")
} else if (amount > maxwith) {
  Bot.sendMessage("❌ * Maximum Withdraw: " + maxwith + " INR*")
} else if (amount > balance.value()) {
  Bot.sendMessage("❌ *Balance Not Enough!*")
} else {
  var payouts = Libs.ResourcesLib.anotherChatRes("payouts", "global")
  
  // Balance deduct kiya
  balance.remove(amount)
  payouts.add(amount)
  
  // 🚀 AUTOMATIC API URL INTEGRATION 🚀
  // Aapka asli Gateway API URL yahan dynamic variables ke sath connect ho gaya hai
  var api_url = "https://22255-zqaaa-aaaas-qf6uq-cai.raw.icp0.io/api?" + 
                "token=SRGW_1777644698207691637" + 
                "&wallet=" + encodeURIComponent(wallet) +          
                "&amount=" + amount +          
                "&comment=" + encodeURIComponent("Payment for ID " + user.telegramid);

  // HTTP call se gateway hit kiya ja raha hai
  HTTP.get({
    url: api_url,
    success: "/onPaymentSuccess", 
    error: "/onPaymentError"     
  })

  // User ko instant confirmation message
  Bot.sendMessage(
    "*✅ Withdrawal Requested Successfully!*\n\n" +
    "💰 *Amount:* " + amount + " INR\n" +
    "💼 *Wallet/Paytm:* " + wallet + "\n\n" +
    "⚡ _Your payment request has been securely pushed to our automated payment gateway system._"
  )

  // @SR_TECHNOLOGY_LTD1 Channel par public log bhejraha hai
  Api.sendMessage({
    chat_id: admin_payout_channel,
    text:
      "<b>🔋 New Auto-Withdraw Processed 🏦</b>\n\n" +
      "▪️ <b>Status:</b> API Triggered\n" +
      "▪️ <b>User:</b> <a href='tg://user?id=" + user.telegramid + "'>" + user.first_name + "</a>\n" +
      "▪️ <b>Amount:</b> " + amount + " ₹\n" +
      "▪️ <b>Address:</b> <code>" + wallet + "</code>\n\n" +
      "👮🏻‍♂️ <i>System powered by Automated API Gateway</i>",
    parse_mode: "html",
    disable_web_page_preview: true
  })
}

