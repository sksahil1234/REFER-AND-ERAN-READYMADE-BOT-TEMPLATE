/*CMD
  command: /mainmenu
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

var refAmount = parseFloat(1); // Per Refer Amount
var userStat = User.getProperty("userStatus");

// 1. SINGLE PIPE KO DOUBLE PIPE (||) SE FIX KIYA
if (!userStat || userStat == "left") {
  Bot.runCommand("/start");
  return;
} 

// 2. LOGICAL CONDITIONS KO SATH MEIN FIX KIYA
if (userStat == "member" || userStat == "administrator" || userStat == "creator") {
  
  var referCount = User.getProperty("ReferStatus");
  if (referCount == undefined) {
    let refUser = RefLib.getAttractedBy();
    if (refUser) {
      var refbal = Libs.ResourcesLib.anotherUserRes("balance", refUser.telegramid);
      refbal.add(refAmount);
      
      Api.sendMessage({
        chat_id: refUser.telegramid,
        text: "You have received 1 RS from " + user.first_name + "",
        parse_mode: "html"
      });
      User.setProperty("ReferStatus", "valid", "string");
    }
  }
  
  // Inline button click response cleanup
  if (request.data) {
    Api.deleteMessage({
      message_id: request.message.message_id
    });
  }

  // 3. KEYBOARD LAYOUT IS NOW FULLY FUNCTIONAL
  Bot.sendKeyboard(
    "💰 Balance, 👫 Invite\n🗂 Wallet, 🎁 Bonus, 📤 Withdraw\n📊 Statistics",
    "*🏡 Welcome To Main Menu*"
  );
}

