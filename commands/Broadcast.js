/*CMD
  command: Broadcast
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

Bot.sendMessage("📣 <b>Enter Broadcast Message:</b>\n\nJo bhi message aap sabhi users ko bhejna chahte hain, wo niche type karke send kijiye (Aap HTML tags use kar sakte hain):", {parse_mode: "html"});

Bot.run({
  command: "/execute-broadcast"
});

