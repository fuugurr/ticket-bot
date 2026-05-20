console.log(`
console.log('Code by L7');
`);

const { Routes, REST } = require('discord.js');
const { CustomClient } = require('./src/utils/index');
const fs = require('fs');
const path = require('path');

const client = new CustomClient();

// Load commands
const commands = [];
const commandFiles = fs.readdirSync('./src/commands').filter(f => f.endsWith('.js'));

for (const file of commandFiles) {
  const command = require(`./src/commands/${file}`);
  client.commands.set(command.name, command);
  commands.push(command.data);
}

// Load interactions
const interactionsFiles = fs.readdirSync('./src/interactions').filter(f => f.endsWith('.js'));

for (const file of interactionsFiles) {
  const interaction = require(`./src/interactions/${file}`);
  client.interactions.set(interaction.name, interaction);
}

// Load events
const eventsFiles = fs.readdirSync('./src/events').filter(f => f.endsWith('.js'));

for (const file of eventsFiles) {
  const event = require(`./src/events/${file}`);
  client.on(event.name, (...args) => event.execute(client, ...args));
}

// Load locale files
const localesPath = path.resolve(__dirname, './src/locale');
const localeFiles = fs.readdirSync(localesPath).filter(f => f.endsWith('.json'));

for (const file of localeFiles) {
  const locale = require(path.join(localesPath, file));
  const localeName = path.basename(file, '.json');
  client.locale.set(localeName, locale);
}

const rest = new REST({ version: '10' }).setToken(client.config.TOKEN);

client.once('ready', async () => {
  try {
    await rest.put(Routes.applicationCommands(client.user.id), { body: commands });

    console.log(`Bot is online! ${client.user.username}`);
    console.log('Code by Wick Studio');
    console.log('discord.gg/wicks');
  } catch (error) {
    console.error('Error registering slash commands:', error);
  }

  require('./src/dashboard/dashboard')(client);
});

client.login(client.config.TOKEN);

process.on('unhandledRejection', (reason) => {
  console.log('[antiCrash] Unhandled Rejection');
  console.log(reason);
});

process.on('uncaughtException', (err) => {
  console.log('[antiCrash] Uncaught Exception');
  console.log(err);
});

process.on('uncaughtExceptionMonitor', (err) => {
  console.log('[antiCrash] Uncaught Exception (Monitor)');
  console.log(err);
});
