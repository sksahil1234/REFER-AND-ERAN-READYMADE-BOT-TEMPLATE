/*CMD
  command: /setwallet
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER
*✏️ Now Send Your WALLET NUMBER To Use It For Future Withdrawals*

⚠️_ This Wallet Will Be Used For Future Withdrawals !!_
  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var wallet = User.getProperty("wallet")
var wallet = User.setProperty("wallet", message, "string")
Bot.sendMessage("*👉🏻 Wallet Set :- * "+message+"")
