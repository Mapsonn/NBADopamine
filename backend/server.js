/**
 * NBA Clutch Alert - Backend Server
 * Real-time close game notifications for NBA games
 */

import express from 'express';
import { createServer } from 'http';
import cors from 'cors';
import { initializeSocket } from './socket.js';
import { startScheduler } from './scheduler.js';
import { getAllTeams, fetchLiveGames, fetchAllGames, getScoreboardMeta } from './nbaService.js';
import { getClutchThreshold, setClutchThreshold } from './clutchDetector.js';

const app = express();
const httpServer = createServer(app);

app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));
app.use(express.json());

initializeSocket(httpServer);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/teams', async (req, res) => {
  try {
    const teams = await getAllTeams();
    res.json(teams);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch teams' });
  }
});

app.get('/api/games', async (req, res) => {
  try {
    const games = await fetchAllGames();
    res.json(games);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch games' });
  }
});

app.get('/api/games/live', async (req, res) => {
  try {
    const games = await fetchLiveGames();
    res.json(games);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch live games' });
  }
});

app.get('/api/scoreboard', async (req, res) => {
  try {
    const meta = await getScoreboardMeta();
    res.json(meta);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch scoreboard info' });
  }
});

app.get('/api/settings/threshold', (req, res) => {
  res.json({ threshold: getClutchThreshold() });
});

app.post('/api/settings/threshold', (req, res) => {
  const { threshold } = req.body;
  if (typeof threshold !== 'number' || threshold < 1 || threshold > 30) {
    return res.status(400).json({ error: 'Threshold must be a number between 1 and 30' });
  }
  setClutchThreshold(threshold);
  res.json({ threshold: getClutchThreshold() });
});

const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════╗
║         NBA Clutch Alert - Backend            ║
║                                               ║
║  Server running on http://localhost:${PORT}      ║
║  WebSocket ready for connections              ║
╚═══════════════════════════════════════════════╝
  `);
  
  startScheduler();
});
