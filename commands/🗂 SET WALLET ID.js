/*CMD
  command: 🗂 SET WALLET ID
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

var wallet = User.getProperty("wallet", "⛔ Not Set")

// Aapke Gateway ka App URL jahan user account banayega
var app_url = "sr-gateway-in-6lq.caffeine.xyz" 

Api.sendMessage({
  text: "<b>💡 Your Currently Set Wallet ID Is:</b> <code>" + wallet + "</code>\n\n" +
        "⚠️ <b>Important Note:</b> Agar aapka is gateway par account nahi hai, toh niche diye gaye 📱 <b>Open Gateway App</b> button par click karke pehle apna account banayein. Uske baad apna Wallet ID yahan set karein.", 
  parse_mode: "html", 
  disable_web_page_preview: true, 
  reply_markup: {
    inline_keyboard: [
      // Pehla button user ko direct aapke gateway web app par le jayega account banane ke liye
      [{ text: "📱 click here to  Open Gateway App (Register & get your wallet ID )", url: app_url }],
      // Dusra button wahi purana kaam karega jisse user number/ID set kar sake
      [{ text: "💠 now click to add your Wallet ID 💠", callback_data: "/setwallet" }]
    ]
  }
});

