const mineflayer = require('mineflayer');
const { pathfinder, Movements, goals } = require('mineflayer-pathfinder');
const { mineflayer: mineflayerViewer } = require('prismarine-viewer');
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Configuration du bot
const bot = mineflayer.createBot({
  host: 'localhost', // Remplace par l'IP de ton serveur
  port: 25565,
  username: 'Stela'
});

// Chargement des plugins
bot.loadPlugin(pathfinder);

// Servir les fichiers statiques (HTML, CSS, images)
app.use(express.static('public'));
app.use('/skin.png', express.static('skin.png')); // Permet d'accéder au skin à la racine

bot.once('spawn', () => {
  console.log('✅ Bot connecté au serveur Minecraft !');
  
  // Vue subjective (POV) du bot sur le port 3000
  mineflayerViewer(bot, { port: 3000, firstPerson: true });
});

// Communication temps réel avec l'interface Web
io.on('connection', (socket) => {
  console.log('🌐 Un utilisateur a ouvert l\'interface web');

  // Commande : Suivre le joueur le plus proche
  socket.on('follow-player', () => {
    const player = Object.values(bot.players).find(p => p.entity !== null);
    if (player && player.entity) {
      const mcData = require('minecraft-data')(bot.version);
      const movements = new Movements(bot, mcData);
      bot.pathfinder.setMovements(movements);
      bot.pathfinder.setGoal(new goals.GoalFollow(player.entity, 2), true);
      bot.chat("Je te suis !");
    }
  });

  // Commande : Arrêter
  socket.on('stop-player', () => {
    bot.pathfinder.setGoal(null);
    bot.chat("J'arrête.");
  });
});

server.listen(8080, () => {
  console.log('🚀 Interface accessible sur http://localhost:8080');
  console.log('📺 Flux vidéo interne sur http://localhost:3000');
});