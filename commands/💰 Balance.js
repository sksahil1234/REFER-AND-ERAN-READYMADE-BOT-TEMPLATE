/*CMD
  command: 💰 Balance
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

var balance = Libs.ResourcesLib.userRes("balance")
Api.sendMessage({
  text: "<b>🙌🏻 User = "+user.first_name+"\n\n💰 Balance  = "+balance.value()+" RS \n\n🪢 Invite To Earn More</b>",
  parse_mode:"html", 
  disable_web_page_preview: true
})
