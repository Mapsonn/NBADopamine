/**
 * Socket.io configuration and event handlers
 */

import { Server } from 'socket.io';

let io = null;

/**
 * Initialize Socket.io server
 * @param {Object} httpServer - HTTP server instance
 * @returns {Object} Socket.io server instance
 */
export function initializeSocket(httpServer) {
  io = new Server(httpServer, {
    cors: {
      origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
      methods: ['GET', 'POST'],
      credentials: true
    }
  });

  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);

    socket.on('subscribe-teams', (teams) => {
      console.log(`Client ${socket.id} subscribed to teams:`, teams);
      socket.data.subscribedTeams = teams;
    });

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });

  return io;
}

/**
 * Get the Socket.io server instance
 * @returns {Object} Socket.io server instance
 */
export function getIO() {
  if (!io) {
    throw new Error('Socket.io not initialized. Call initializeSocket first.');
  }
  return io;
}

/**
 * Emit clutch game alert to all connected clients
 * @param {Object} clutchGame - Clutch game data
 */
export function emitClutchGame(clutchGame) {
  if (!io) {
    console.error('Socket.io not initialized');
    return;
  }
  
  io.emit('clutch-game', clutchGame);
  console.log(`Emitted clutch-game event for: ${clutchGame.homeTeam.name} vs ${clutchGame.awayTeam.name}`);
}

/**
 * Emit live games update to all connected clients
 * @param {Array} games - Array of live games
 */
export function emitLiveGames(games) {
  if (!io) {
    console.error('Socket.io not initialized');
    return;
  }
  
  io.emit('live-games', games);
}

/**
 * Emit all games (scheduled, live, final) to all connected clients
 * @param {Array} games - Array of all games
 */
export function emitAllGames(games) {
  if (!io) {
    console.error('Socket.io not initialized');
    return;
  }
  
  io.emit('all-games', games);
}

export default {
  initializeSocket,
  getIO,
  emitClutchGame,
  emitLiveGames,
  emitAllGames
};
