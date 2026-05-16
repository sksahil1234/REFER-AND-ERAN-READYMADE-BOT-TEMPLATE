/*CMD
  command: /adminhelp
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

// ⚠️ Dono Admin IDs allow-listed hain taaki panel dono id par open ho sake
if (user.telegramid == 6561010416 || user.telegramid == 6624207638) {

  // Global Properties Fetching (Variables load kiye ja rahe hain taaki crash na ho)
  var bot_status = Bot.getProperty("BotStatus", "🟢 ON");
  var withdraw_status = Bot.getProperty("WithdrawStatus", "🟢 ON");
  var region = Bot.getProperty("AllowedRegion", "🌍 IND & BD");
  var ref_reward = Bot.getProperty("RefReward", "1");
  var daily_bonus = Bot.getProperty("DailyBonus", "0");
  var min_with = Bot.getProperty("MinWithdraw", "10");
  var max_with = Bot.getProperty("MaxWithdraw", "15");
  var with_tax = Bot.getProperty("WithdrawTax", "0");
  var payout_channel = Bot.getProperty("PayoutChannel", "@SR_TECHNOLOGY_LTD1");
  var whole_amount = Bot.getProperty("WholeAmount", "🟢 ON");
  var new_alerts = Bot.getProperty("NewAlerts", "🟢 ON");
  var verify_status = Bot.getProperty("DeviceVerification", "🟢 ON");

  var txt = "🆕 <b>BASIC PANEL - CASH PANDA</b>\n" +
            "━━━━━━━━━━━━━━━━━━\n" +
            "👨‍💻 <b>Admin:</b> SR TECHNOLOGY LTD™\n\n" +
            "⚙️ <b>Global Settings</b>\n" +
            "├ Bot Status: " + bot_status + "\n" +
            "├ Withdrawals: " + withdraw_status + "\n" +
            "├ Allowed Region: " + region + "\n" +
            "└ 🛡️ Device Verify: " + verify_status + "\n\n" +
            "💰 <b>Financial Statistics</b>\n" +
            "├ Referral Reward: ₹" + ref_reward + "\n" +
            "├ Daily Bonus: Max ₹" + daily_bonus + "\n" +
            "├ Withdraw Limits: ₹" + min_with + " - ₹" + max_with + "\n" +
            "└ Withdraw Tax: " + with_tax + "%\n\n" +
            "📢 <b>Channels & Network</b>\n" +
            "└ Payout Channel: " + payout_channel;

  // AAPKE SAARE PURAANE BUTTONS 100% SURAKSHIT AUR WORKING HAIN
  var buttons = [
    [{ text: "User Verification", callback_data: "/manual-verify" }],
    [{ text: "Bot: " + bot_status, callback_data: "/toggle-bot" }, { text: "Withdraw: " + withdraw_status, callback_data: "/toggle-with" }],
    [{ text: "🌍 Region: " + region, callback_data: "/set-region" }],
    [{ text: "Set Refer", callback_data: "/set-refer" }, { text: "Set Payout", callback_data: "/set-payout" }],
    [{ text: "Bonus Settings", callback_data: "/set-bonus" }, { text: "Set Tax %", callback_data: "/set-tax" }],
    [{ text: "💳 Reset All Balances", callback_data: "/action-logs" }],
    [{ text: "Force Channels In Bot", callback_data: "/force-ch" }, { text: "Payout Channel", callback_data: "/set-payout-ch" }],
    [{ text: "🎟 R-Code Panel", callback_data: "/rcode-panel" }, { text: "🎟 Send R-Code Msg", callback_data: "/send-rcode" }],
    [{ text: "📦 Gift Codes", callback_data: "/gift-codes" }],
    [{ text: "User Details", callback_data: "/user-details" }, { text: "Manual Verify", callback_data: "/manual-verify" }],
    [{ text: "Add Balance", callback_data: "/user-details" }, { text: "Add Multi-Task", callback_data: "/multitask" }],
    [{ text: "🛡️ Device Verify: " + verify_status, callback_data: "/toggle-device-verify" }], 
    [{ text: "Broadcast", callback_data: "/rcode-panel" }], 
    [{ text: "Ban User", callback_data: "/user-details" }, { text: "Unban User", callback_data: "/user-details" }],
    [{ text: "Ban Wallet", callback_data: "/admin-banwall" }, { text: "Unban Wallet", callback_data: "/admin-unbanwall" }],
    [{ text: "Amount In Whole: " + whole_amount, callback_data: "/toggle-whole" }],
    [{ text: "Statistics", callback_data: "/bot-stats" }, { text: "Action Logs", callback_data: "/action-logs" }],
    [{ text: "New Alerts: " + new_alerts, callback_data: "/toggle-alerts" }]
  ];

  // Dynamic menu layer sending
  if (request.data) {
    Api.editMessageText({
      message_id: request.message.message_id,
      text: txt,
      parse_mode: "html",
      reply_markup: { inline_keyboard: buttons }
    });
  } else {
    Api.sendMessage({
      text: txt,
      parse_mode: "html",
      reply_markup: { inline_keyboard: buttons }
    });
  }

} else {
  Bot.sendMessage("❌ Only registered admins can call this control system.");
}

