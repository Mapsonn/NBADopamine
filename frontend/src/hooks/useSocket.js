/**
 * Custom hook for Socket.io connection and events
 */

import { useEffect, useState, useCallback } from 'react';
import { connectSocket, disconnectSocket, getSocket } from '../services/socket';

export function useSocket() {
  const [isConnected, setIsConnected] = useState(false);
  const [liveGames, setLiveGames] = useState([]);
  const [allGames, setAllGames] = useState([]);
  const [clutchAlerts, setClutchAlerts] = useState([]);

  useEffect(() => {
    const socket = connectSocket();

    function onConnect() {
      setIsConnected(true);
    }

    function onDisconnect() {
      setIsConnected(false);
    }

    function onLiveGames(games) {
      setLiveGames(games);
    }

    function onAllGames(games) {
      setAllGames(games);
    }

    function onClutchGame(game) {
      setClutchAlerts(prev => {
        const exists = prev.some(g => g.id === game.id && g.quarter === game.quarter);
        if (exists) return prev;
        return [game, ...prev].slice(0, 10);
      });
    }

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('live-games', onLiveGames);
    socket.on('all-games', onAllGames);
    socket.on('clutch-game', onClutchGame);

    if (socket.connected) {
      setIsConnected(true);
    }

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('live-games', onLiveGames);
      socket.off('all-games', onAllGames);
      socket.off('clutch-game', onClutchGame);
    };
  }, []);

  const clearAlerts = useCallback(() => {
    setClutchAlerts([]);
  }, []);

  const dismissAlert = useCallback((gameId) => {
    setClutchAlerts(prev => prev.filter(g => g.id !== gameId));
  }, []);

  return {
    isConnected,
    liveGames,
    allGames,
    clutchAlerts,
    clearAlerts,
    dismissAlert
  };
}

export default useSocket;
