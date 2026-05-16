/*CMD
  command: 🎁 Bonus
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

// BJS Mode: ON
var text_msg = "🎁 <b>WELCOME TO BONUS CENTER</b>\n\nNiche diye gaye buttons ka use karke aap apna free Daily Bonus claim kar sakte hain ya fir koi bhi valid Gift Card code redeem kar sakte hain!";

Api.sendMessage({
    text: text_msg,
    parse_mode: "html",
    reply_markup: {
        inline_keyboard: [
            [{ text: "🧧 Claim Daily Bonus", callback_data: "/claim-daily-bonus" }],
            [{ text: "🎫 Claim Gift Card / Promo Code", callback_data: "/ask-giftcode" }]
        ]
    }
});

