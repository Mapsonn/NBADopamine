/**
 * Custom hook for managing favorite teams
 */

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'nba-clutch-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : { allTeams: true, teams: [] };
    } catch {
      return { allTeams: true, teams: [] };
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleAllTeams = useCallback(() => {
    setFavorites(prev => ({
      ...prev,
      allTeams: !prev.allTeams,
      teams: !prev.allTeams ? [] : prev.teams
    }));
  }, []);

  const toggleTeam = useCallback((teamId) => {
    setFavorites(prev => {
      const isSelected = prev.teams.includes(teamId);
      const newTeams = isSelected
        ? prev.teams.filter(id => id !== teamId)
        : [...prev.teams, teamId];
      
      return {
        allTeams: false,
        teams: newTeams
      };
    });
  }, []);

  const isTeamFavorite = useCallback((teamId) => {
    return favorites.allTeams || favorites.teams.includes(teamId);
  }, [favorites]);

  const shouldNotifyForGame = useCallback((game) => {
    if (favorites.allTeams) return true;
    return favorites.teams.includes(game.homeTeam.id) || 
           favorites.teams.includes(game.awayTeam.id);
  }, [favorites]);

  return {
    favorites,
    toggleAllTeams,
    toggleTeam,
    isTeamFavorite,
    shouldNotifyForGame
  };
}

export default useFavorites;
