const { 
  Client, 
  GatewayIntentBits, 
  Partials,
  ActivityType
} = require("discord.js");

// 🔒 الأشخاص المسموح لهم باستخدام الأمر
const allowedUsers = [
  "1084053899071197215",
  "1003034280395538533",
  "1142471489505996870",
  "1206918116437925898",
  "1353360903789088891",
  "832652800143130715",
];

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages
  ],
  partials: [Partials.Channel]
});

const TOKEN = process.env.TOKEN;

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);

  // 🔥 ستاتس البوت
  client.user.setActivity("Powered By FTRP .", {
    type: ActivityType.Playing
  });
});

client.on("messageCreate", async (message) => {
  try {
    if (!message.guild) return;
    if (message.author.bot) return;

    if (!message.content.startsWith("!Dm")) return;

    // 🔒 صلاحية
    if (!allowedUsers.includes(message.author.id)) {
      return message.reply("❌ تـم مـنـعـك مـن قـبـل الـحـمـايـة ،، لاتـمـلـك أي صـلاحـيـات للأسـتـخـدام .");
    }

    const args = message.content.trim().split(" ").slice(1);

    const userId = args[0];
    if (!userId) {
      return message.reply("❌ الـرجـاء كـتـابـة ID الـشـخـص .");
    }

    const msg = args.slice(1).join(" ");
    if (!msg) {
      return message.reply("الـرجـاء كـتـابـة الـرسـالـة الـمـطـلـوبـة .");
    }

    const user = await client.users.fetch(userId).catch(() => null);

    if (!user) {
      return message.reply("❌ فـشـل الـعـثـور عـلـى الـشـخـص غـالـبـا غـيـر مـتـواجـد داخـل الـسـيـرفـر .");
    }

    try {
      await user.send(msg);
      message.channel.send("✅ تـم الأرسـال بـنـجـاح .");
    } catch (err) {
      message.channel.send("فـشـل الأرسـال ،، غـالـبـا الـشـخـص مـقـفـل الـخـاص حـقـه .");
    }

  } catch (err) {
    console.error(err);
  }
});

client.login(TOKEN);
