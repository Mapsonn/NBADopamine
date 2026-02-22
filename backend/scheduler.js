/**
 * Scheduler - Background worker for monitoring NBA games
 * Runs every 30 seconds to check for clutch game situations
 */

import { fetchLiveGames, fetchAllGames } from './nbaService.js';
import { detectClutchGames, formatClutchMessage, isClutchGame } from './clutchDetector.js';
import { emitClutchGame, emitLiveGames, emitAllGames } from './socket.js';

let schedulerInterval = null;
const POLL_INTERVAL = 30000;

/**
 * Process live games and detect clutch situations
 */
async function processGames() {
  try {
    const [liveGames, allGames] = await Promise.all([
      fetchLiveGames(),
      fetchAllGames()
    ]);
    
    const liveGamesWithClutch = liveGames.map(game => ({
      ...game,
      clutchInfo: isClutchGame(game)
    }));
    
    const allGamesWithClutch = allGames.map(game => ({
      ...game,
      clutchInfo: game.status === 'live' ? isClutchGame(game) : { isClutch: false }
    }));
    
    emitLiveGames(liveGamesWithClutch);
    emitAllGames(allGamesWithClutch);
    
    const newClutchGames = detectClutchGames(liveGames);
    
    for (const clutchGame of newClutchGames) {
      const message = formatClutchMessage(clutchGame);
      console.log(`\n🚨 CLUTCH ALERT:\n${message}\n`);
      
      emitClutchGame({
        ...clutchGame,
        message,
        timestamp: new Date().toISOString()
      });
    }
    
    console.log(`[${new Date().toLocaleTimeString()}] Processed ${liveGames.length} live games, ${newClutchGames.length} new clutch alerts`);
    
  } catch (error) {
    console.error('Error processing games:', error);
  }
}

/**
 * Start the background scheduler
 */
export function startScheduler() {
  if (schedulerInterval) {
    console.log('Scheduler already running');
    return;
  }
  
  console.log(`Starting game monitor (polling every ${POLL_INTERVAL / 1000} seconds)...`);
  
  processGames();
  
  schedulerInterval = setInterval(processGames, POLL_INTERVAL);
}

/**
 * Stop the background scheduler
 */
export function stopScheduler() {
  if (schedulerInterval) {
    clearInterval(schedulerInterval);
    schedulerInterval = null;
    console.log('Scheduler stopped');
  }
}

/**
 * Manually trigger a game check
 */
export async function triggerCheck() {
  await processGames();
}

export default {
  startScheduler,
  stopScheduler,
  triggerCheck
};
