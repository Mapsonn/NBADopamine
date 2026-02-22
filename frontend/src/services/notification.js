/**
 * Browser Notifications service
 */

let permissionGranted = false;

export async function requestNotificationPermission() {
  if (!('Notification' in window)) {
    console.warn('This browser does not support notifications');
    return false;
  }

  if (Notification.permission === 'granted') {
    permissionGranted = true;
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    permissionGranted = permission === 'granted';
    return permissionGranted;
  }

  return false;
}

export function showNotification(title, options = {}) {
  if (!permissionGranted && Notification.permission !== 'granted') {
    console.warn('Notification permission not granted');
    return null;
  }

  const notification = new Notification(title, {
    icon: '/basketball.svg',
    badge: '/basketball.svg',
    vibrate: [200, 100, 200],
    ...options
  });

  notification.onclick = () => {
    window.focus();
    notification.close();
  };

  return notification;
}

export function showClutchNotification(game) {
  const title = 'Close Game Alert 🚨';
  const quarterText = game.quarter === 3 ? '3rd' : '4th';
  const body = `${game.homeTeam.name} vs ${game.awayTeam.name} is within ${game.clutchInfo.scoreDifference} points in the ${quarterText} quarter.`;

  return showNotification(title, {
    body,
    tag: `clutch-${game.id}`,
    requireInteraction: true
  });
}

export function isNotificationSupported() {
  return 'Notification' in window;
}

export function getNotificationPermission() {
  if (!isNotificationSupported()) return 'unsupported';
  return Notification.permission;
}

export default {
  requestNotificationPermission,
  showNotification,
  showClutchNotification,
  isNotificationSupported,
  getNotificationPermission
};
