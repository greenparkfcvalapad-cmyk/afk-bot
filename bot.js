// ===============================
// Aternos Always-On Jump Bot
// ===============================

const mineflayer = require("mineflayer");

// === Server Info ===
const host = "Ullivada.aternos.me"; // Aternos server IP
const port = 43647; // Aternos port
let botNumber = 1; // To auto-change usernames if kicked

// === Function to create bot ===
function createBot() {
  const username = "AFK_Bot" + botNumber; // Bot name (unique each time)

  console.log(`🚀 Starting bot with username: ${username}`);

  const bot = mineflayer.createBot({
    host,
    port,
    username,
  });

  // When bot joins the server
  bot.on("spawn", () => {
    console.log("✅ Bot has joined the server!");

    // Jump every 5 seconds to stay active
    setInterval(() => {
      bot.setControlState("jump", true);
      setTimeout(() => {
        bot.setControlState("jump", false);
      }, 500); // short jump
    }, 5000);
  });

  // If bot gets disconnected
  bot.on("end", () => {
    console.log("❌ Bot disconnected. Reconnecting in 5s...");
    botNumber++; // change username on next reconnect
    setTimeout(createBot, 5000);
  });

  // If there is an error
  bot.on("error", (err) => {
    console.log("⚠️ Error: " + err.message);
  });
}

// Start the bot
createBot();
