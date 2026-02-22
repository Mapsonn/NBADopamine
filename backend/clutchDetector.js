/**
 * Clutch Detector - Determines if a game is in "clutch" mode
 * A game is clutch when:
 * - Quarter >= 3 (3rd or 4th quarter)
 * - Score difference <= threshold (default: 10 points)
 */

const alertedGames = new Map();

let clutchThreshold = 10;

/**
 * Set the clutch threshold
 * @param {number} threshold - Points difference threshold
 */
export function setClutchThreshold(threshold) {
  clutchThreshold = threshold;
}

/**
 * Get the current clutch threshold
 * @returns {number} Current threshold
 */
export function getClutchThreshold() {
  return clutchThreshold;
}

/**
 * Check if a game is in clutch mode
 * @param {Object} game - Game object with quarter and team scores
 * @returns {Object} Clutch status with details
 */
export function isClutchGame(game) {
  const { quarter, homeTeam, awayTeam } = game;
  const scoreDifference = Math.abs(homeTeam.score - awayTeam.score);
  
  const isClutch = quarter >= 3 && scoreDifference <= clutchThreshold;
  
  return {
    isClutch,
    quarter,
    scoreDifference,
    threshold: clutchThreshold
  };
}

/**
 * Process games and detect new clutch situations
 * @param {Array} games - Array of game objects
 * @returns {Array} Array of newly detected clutch games
 */
export function detectClutchGames(games) {
  const newClutchGames = [];
  const currentTime = Date.now();
  
  for (const [gameId, alertTime] of alertedGames.entries()) {
    if (currentTime - alertTime > 5 * 60 * 1000) {
      alertedGames.delete(gameId);
    }
  }
  
  for (const game of games) {
    const clutchStatus = isClutchGame(game);
    
    if (clutchStatus.isClutch) {
      const alertKey = `${game.id}_q${game.quarter}`;
      
      if (!alertedGames.has(alertKey)) {
        alertedGames.set(alertKey, currentTime);
        
        newClutchGames.push({
          ...game,
          clutchInfo: clutchStatus
        });
      }
    }
  }
  
  return newClutchGames;
}

/**
 * Format clutch notification message
 * @param {Object} game - Clutch game object
 * @returns {string} Formatted notification message
 */
export function formatClutchMessage(game) {
  const quarterText = game.quarter === 1 ? '1st' :
                      game.quarter === 2 ? '2nd' :
                      game.quarter === 3 ? '3rd' : '4th';
  
  return `Close Game Alert 🚨\n${game.homeTeam.name} vs ${game.awayTeam.name} is within ${game.clutchInfo.scoreDifference} points in the ${quarterText} quarter.`;
}

/**
 * Clear all alerted games (for testing/reset)
 */
export function clearAlertedGames() {
  alertedGames.clear();
}

export default {
  isClutchGame,
  detectClutchGames,
  formatClutchMessage,
  setClutchThreshold,
  getClutchThreshold,
  clearAlertedGames
};
