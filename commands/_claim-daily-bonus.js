/*CMD
  command: /claim-daily-bonus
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

function canRun() {
  var last_run_at = User.getProperty("last_run_at");
  if (!last_run_at) {
    return true;
  }

  var minutes = (Date.now() - last_run_at) / 1000 / 60;
  var minutes_in_day = 24 * 60;
  var next = minutes_in_day - minutes;
  
  var wait_hours = Math.floor(next / 60);
  next -= wait_hours * 60;
  var wait_minutes = Math.floor(next);
  
  if (minutes < minutes_in_day) {
    // ⏳ Telegram popup alert me countdown dikhane ke liye fix kiya hai bhai
    Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: "⏳ Already Claimed! Please wait " + wait_hours + "h " + wait_minutes + "m before next claim.",
      show_alert: true
    });
    
    Bot.sendMessage("⛔ *You Already Received Bonus in Last 24 Hours.*\n⏳ _Time Left: " + wait_hours + " Hours, " + wait_minutes + " Minutes_");
    return false;
  }
  return true;
}

if (!canRun()) {
  return;
}

// 🟢 Agar 24 ghante ho gaye hain toh user ko bonus milega (Bahan aap jitna amount dena chahein 0 ki jagah badal lena)
var daily_bonus_val = parseFloat(Bot.getProperty("DailyBonus", "0")); 

User.setProperty("last_run_at", Date.now(), "integer");
let balance = Libs.ResourcesLib.userRes("balance");
balance.add(daily_bonus_val);

Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "🎉 Success! ₹" + daily_bonus_val + " added.",
  show_alert: true
});

Bot.sendMessage(
  "*🎁 Congrats, you Received " + daily_bonus_val + " INR*\n\n🔍 Check Back After 24 Hours!"
);

