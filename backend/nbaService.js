/**
 * NBA Service - Real NBA API integration
 * Fetches live game data from the official NBA scoreboard API
 * API: https://cdn.nba.com/static/json/liveData/scoreboard/todaysScoreboard_00.json
 */

const NBA_API_URL = 'https://cdn.nba.com/static/json/liveData/scoreboard/todaysScoreboard_00.json';

const NBA_TEAMS = [
  { id: 1610612737, name: 'Hawks', city: 'Atlanta', abbreviation: 'ATL' },
  { id: 1610612738, name: 'Celtics', city: 'Boston', abbreviation: 'BOS' },
  { id: 1610612751, name: 'Nets', city: 'Brooklyn', abbreviation: 'BKN' },
  { id: 1610612766, name: 'Hornets', city: 'Charlotte', abbreviation: 'CHA' },
  { id: 1610612741, name: 'Bulls', city: 'Chicago', abbreviation: 'CHI' },
  { id: 1610612739, name: 'Cavaliers', city: 'Cleveland', abbreviation: 'CLE' },
  { id: 1610612742, name: 'Mavericks', city: 'Dallas', abbreviation: 'DAL' },
  { id: 1610612743, name: 'Nuggets', city: 'Denver', abbreviation: 'DEN' },
  { id: 1610612765, name: 'Pistons', city: 'Detroit', abbreviation: 'DET' },
  { id: 1610612744, name: 'Warriors', city: 'Golden State', abbreviation: 'GSW' },
  { id: 1610612745, name: 'Rockets', city: 'Houston', abbreviation: 'HOU' },
  { id: 1610612754, name: 'Pacers', city: 'Indiana', abbreviation: 'IND' },
  { id: 1610612746, name: 'Clippers', city: 'Los Angeles', abbreviation: 'LAC' },
  { id: 1610612747, name: 'Lakers', city: 'Los Angeles', abbreviation: 'LAL' },
  { id: 1610612763, name: 'Grizzlies', city: 'Memphis', abbreviation: 'MEM' },
  { id: 1610612748, name: 'Heat', city: 'Miami', abbreviation: 'MIA' },
  { id: 1610612749, name: 'Bucks', city: 'Milwaukee', abbreviation: 'MIL' },
  { id: 1610612750, name: 'Timberwolves', city: 'Minnesota', abbreviation: 'MIN' },
  { id: 1610612740, name: 'Pelicans', city: 'New Orleans', abbreviation: 'NOP' },
  { id: 1610612752, name: 'Knicks', city: 'New York', abbreviation: 'NYK' },
  { id: 1610612760, name: 'Thunder', city: 'Oklahoma City', abbreviation: 'OKC' },
  { id: 1610612753, name: 'Magic', city: 'Orlando', abbreviation: 'ORL' },
  { id: 1610612755, name: '76ers', city: 'Philadelphia', abbreviation: 'PHI' },
  { id: 1610612756, name: 'Suns', city: 'Phoenix', abbreviation: 'PHX' },
  { id: 1610612757, name: 'Trail Blazers', city: 'Portland', abbreviation: 'POR' },
  { id: 1610612758, name: 'Kings', city: 'Sacramento', abbreviation: 'SAC' },
  { id: 1610612759, name: 'Spurs', city: 'San Antonio', abbreviation: 'SAS' },
  { id: 1610612761, name: 'Raptors', city: 'Toronto', abbreviation: 'TOR' },
  { id: 1610612762, name: 'Jazz', city: 'Utah', abbreviation: 'UTA' },
  { id: 1610612764, name: 'Wizards', city: 'Washington', abbreviation: 'WAS' }
];

/**
 * Parse game clock from ISO duration format (PT02M55.00S) to readable format
 */
function parseGameClock(gameClock) {
  if (!gameClock) return '0:00';
  
  const match = gameClock.match(/PT(\d+)M([\d.]+)S/);
  if (match) {
    const minutes = match[1];
    const seconds = Math.floor(parseFloat(match[2]));
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  }
  return '0:00';
}

/**
 * Map NBA API game status to our format
 * gameStatus: 1 = not started, 2 = in progress, 3 = final
 */
function mapGameStatus(gameStatus) {
  switch (gameStatus) {
    case 1: return 'scheduled';
    case 2: return 'live';
    case 3: return 'final';
    default: return 'unknown';
  }
}

/**
 * Transform NBA API game object to our internal format
 */
function transformGame(apiGame) {
  return {
    id: apiGame.gameId,
    gameCode: apiGame.gameCode,
    homeTeam: {
      id: apiGame.homeTeam.teamId,
      name: apiGame.homeTeam.teamName,
      city: apiGame.homeTeam.teamCity,
      abbreviation: apiGame.homeTeam.teamTricode,
      score: apiGame.homeTeam.score,
      wins: apiGame.homeTeam.wins,
      losses: apiGame.homeTeam.losses
    },
    awayTeam: {
      id: apiGame.awayTeam.teamId,
      name: apiGame.awayTeam.teamName,
      city: apiGame.awayTeam.teamCity,
      abbreviation: apiGame.awayTeam.teamTricode,
      score: apiGame.awayTeam.score,
      wins: apiGame.awayTeam.wins,
      losses: apiGame.awayTeam.losses
    },
    quarter: apiGame.period,
    timeRemaining: parseGameClock(apiGame.gameClock),
    status: mapGameStatus(apiGame.gameStatus),
    statusText: apiGame.gameStatusText,
    gameTimeUTC: apiGame.gameTimeUTC,
    gameLeaders: apiGame.gameLeaders
  };
}

/**
 * Fetch live NBA games from the official API
 * @returns {Promise<Array>} Array of live game objects
 */
export async function fetchLiveGames() {
  try {
    const response = await fetch(NBA_API_URL);
    
    if (!response.ok) {
      throw new Error(`NBA API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    const games = data.scoreboard?.games || [];
    
    const liveGames = games
      .filter(game => game.gameStatus === 2)
      .map(transformGame);
    
    console.log(`[NBA API] Fetched ${games.length} games, ${liveGames.length} currently live`);
    
    return liveGames;
  } catch (error) {
    console.error('[NBA API] Error fetching live games:', error.message);
    return [];
  }
}

/**
 * Fetch all games for today (including scheduled and finished)
 * @returns {Promise<Array>} Array of all game objects
 */
export async function fetchAllGames() {
  try {
    const response = await fetch(NBA_API_URL);
    
    if (!response.ok) {
      throw new Error(`NBA API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    const games = data.scoreboard?.games || [];
    
    return games.map(transformGame);
  } catch (error) {
    console.error('[NBA API] Error fetching all games:', error.message);
    return [];
  }
}

/**
 * Get all NBA teams
 * @returns {Promise<Array>} Array of team objects
 */
export async function getAllTeams() {
  return NBA_TEAMS;
}

/**
 * Get a specific game by ID
 * @param {string} gameId - The game ID
 * @returns {Promise<Object|null>} Game object or null
 */
export async function getGameById(gameId) {
  try {
    const games = await fetchAllGames();
    return games.find(game => game.id === gameId) || null;
  } catch (error) {
    console.error('[NBA API] Error fetching game by ID:', error.message);
    return null;
  }
}

/**
 * Get scoreboard metadata
 * @returns {Promise<Object>} Scoreboard metadata
 */
export async function getScoreboardMeta() {
  try {
    const response = await fetch(NBA_API_URL);
    
    if (!response.ok) {
      throw new Error(`NBA API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    
    return {
      gameDate: data.scoreboard?.gameDate,
      leagueName: data.scoreboard?.leagueName,
      totalGames: data.scoreboard?.games?.length || 0,
      meta: data.meta
    };
  } catch (error) {
    console.error('[NBA API] Error fetching metadata:', error.message);
    return null;
  }
}

export default {
  fetchLiveGames,
  fetchAllGames,
  getAllTeams,
  getGameById,
  getScoreboardMeta
};
