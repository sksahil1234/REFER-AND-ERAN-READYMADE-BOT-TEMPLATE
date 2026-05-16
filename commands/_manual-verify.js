/*CMD
  command: /manual-verify
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: Enter User ID to Manually Verify/Approve:

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if(user.telegramid == 6561010416){
  User.setProperty("userStatus", "member", "string"); // User status forced bypass
  Bot.sendMessage("✅ User ID <code>" + message + "</code> has been manually verified!", {parse_mode: "html"});
  
  Api.sendMessage({
    chat_id: message,
    text: "🎉 <b>Admin has manually verified your account! You can use the bot now.</b>",
    parse_mode: "html"
  });
}

