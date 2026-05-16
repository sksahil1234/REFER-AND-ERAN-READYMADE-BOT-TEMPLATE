/*CMD
  command: /force-ch
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: Send new channel usernames separated by space (Example: @ch1 @ch2 @ch3):


  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (user.telegramid == 6561010416) {
  Bot.setProperty("ForceChannels", message, "string");
  Bot.sendMessage("✅ Force join channels successfully updated!");
  Bot.runCommand("/adminhelp");
}

