require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

// 🔧 CONFIG
const canalPrincipal = '1491123520472748185';

const canaisMensagem = [
  '1490119602397511760',
  '1490463830910697712'
];

const canaisPing = [
  '1490119602397511760',
  '1490120947494289529',
  '1490463784496533544',
  '1490463830910697712'
];

const emojiInicio = '<a:c_seta:1490521691917516893>';
const emojiFinal = '<a:b1white:1490192514974748764>';

// ✅ evento correto
client.once('ready', () => {
  console.log(`✅ Bot online como ${client.user.tag}`);
});

client.on('guildMemberAdd', async (member) => {

  const canal = member.guild.channels.cache.get(canalPrincipal);
  if (!canal) return;

  const canaisTexto = canaisMensagem.map(id => `<#${id}>`).join(' e ');

  const msgPrincipal = await canal.send({
    content: `${emojiInicio} Bem-vindo ${member}, dá uma olhada em ${canaisTexto} ${emojiFinal}`
  });

  // ⏱️ apaga mensagem principal em 30s
  setTimeout(() => {
    msgPrincipal.delete().catch(() => {});
  }, 30000);

  // 🔕 ping nos canais secundários
  for (const id of canaisPing) {
    const ch = member.guild.channels.cache.get(id);
    if (!ch) continue;

    try {
      const msg = await ch.send({ content: `${member}` });

      setTimeout(() => {
        msg.delete().catch(() => {});
      }, 5000);

    } catch (err) {
      console.log(`Erro no canal ${id}:`, err.message);
    }
  }

});

// 🔐 TOKEN seguro via .env
client.login(process.env.TOKEN);