const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.GuildMembers
  ],
  partials: ["CHANNEL"]
});

const TOKEN = process.env.TOKEN;

client.on("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (!message.content.startsWith("!dm")) return;

  const args = message.content.split(" ");
  const userId = args[1];
  const text = args.slice(2).join(" ");

  try {
    const user = await client.users.fetch(userId);
    await user.send(text);
    message.reply("✔️ تم إرسال الرسالة");
  } catch (err) {
    message.reply("❌ فشل الإرسال");
  }
});

client.login(TOKEN);
