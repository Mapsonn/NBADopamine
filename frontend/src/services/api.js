/**
 * API service for REST endpoints
 */

const API_URL = 'http://localhost:3001/api';

export async function fetchTeams() {
  const response = await fetch(`${API_URL}/teams`);
  if (!response.ok) throw new Error('Failed to fetch teams');
  return response.json();
}

export async function fetchGames() {
  const response = await fetch(`${API_URL}/games`);
  if (!response.ok) throw new Error('Failed to fetch games');
  return response.json();
}

export async function getThreshold() {
  const response = await fetch(`${API_URL}/settings/threshold`);
  if (!response.ok) throw new Error('Failed to fetch threshold');
  return response.json();
}

export async function setThreshold(threshold) {
  const response = await fetch(`${API_URL}/settings/threshold`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ threshold })
  });
  if (!response.ok) throw new Error('Failed to set threshold');
  return response.json();
}

export default {
  fetchTeams,
  fetchGames,
  getThreshold,
  setThreshold
};
