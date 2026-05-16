/*CMD
  command: /onPaymentError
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

// Agar API fail ho jaye ya server busy ho
Bot.sendMessage("⚠️ *Auto-Payment Alert:* Gateway server is busy. Admin will manually verify and release your funds shortly be patience.");

