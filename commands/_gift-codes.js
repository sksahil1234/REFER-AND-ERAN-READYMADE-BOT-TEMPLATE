/*CMD
  command: /gift-codes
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

if (user.telegramid == 6561010416 || user.telegramid == 6624207638) {
  
  if (!params) {
    Bot.sendMessage("🎟 <b>Gift Code Kaise Banayein?</b>\n\nCommand ke aage code ka naam aur amount likhein.\n\n<b>Example:</b>\n<code>/gift-codes FREE50 50</code>\n<i>(Isse FREE50 naam ka code banega jise claim karne par ₹50 milenge)</i>", {parse_mode: "html"});
    return;
  }

  var parts = params.split(" ");
  var code_name = parts[0].toUpperCase();
  var code_value = parseFloat(parts[1]);

  if (!code_name || isNaN(code_value)) {
    Bot.sendMessage("❌ Code ka naam ya amount galat hai. Example: <code>/gift-codes PROMO10 10</code>", {parse_mode: "html"});
    return;
  }

  // Database mein code save kar rahe hain
  Bot.setProperty("gift_code_val_" + code_name, code_value, "integer");
  Bot.setProperty("gift_code_status_" + code_name, "active", "string");

  Bot.sendMessage("🎉 <b>Gift Code Created!</b>\n\n🎫 <b>Code:</b> <code>" + code_name + "</code>\n💰 <b>Value:</b> ₹" + code_value + "\n\nAb aap ise channel par share kar sakte hain!", {parse_mode: "html"});
}

