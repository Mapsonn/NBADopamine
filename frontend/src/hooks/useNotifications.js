/**
 * Custom hook for browser notifications
 */

import { useState, useEffect, useCallback } from 'react';
import { 
  requestNotificationPermission, 
  showClutchNotification,
  getNotificationPermission,
  isNotificationSupported 
} from '../services/notification';

export function useNotifications() {
  const [permission, setPermission] = useState(() => getNotificationPermission());
  const [supported] = useState(() => isNotificationSupported());

  const requestPermission = useCallback(async () => {
    const granted = await requestNotificationPermission();
    setPermission(getNotificationPermission());
    return granted;
  }, []);

  const notifyClutchGame = useCallback((game) => {
    if (permission === 'granted') {
      showClutchNotification(game);
    }
  }, [permission]);

  return {
    permission,
    supported,
    requestPermission,
    notifyClutchGame
  };
}

export default useNotifications;
