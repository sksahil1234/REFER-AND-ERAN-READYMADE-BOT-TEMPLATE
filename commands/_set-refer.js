/*CMD
  command: /set-refer
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: NO SEND REFERRAL AMOUNT 👇🏻

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (user.telegramid != 6561010416) { return; }

// Agar user ne abhi tak amount nahi bheja hai, toh sawal poochega aur wait karega
if (!message || message.startsWith("/")) {
  Bot.sendMessage("✏️ <b>Enter new referral reward amount (INR):</b>", {parse_mode: "html"});
  Bot.run({ command: "/set-refer" }); // Input ka wait karega
} else {
  // Jaise hi user number bhejega, loop break hoga aur data save hoga
  Bot.setProperty("RefReward", message, "string");
  Bot.sendMessage("✅ Referral Reward successfully updated to: ₹" + message);
  Bot.runCommand("/adminhelp"); // Panel refresh
}

