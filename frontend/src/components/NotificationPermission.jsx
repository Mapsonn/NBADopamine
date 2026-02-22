/**
 * Component for requesting notification permission
 */

export function NotificationPermission({ permission, supported, onRequestPermission }) {
  if (!supported) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-800">
        <p className="text-sm">
          ⚠️ Your browser doesn't support notifications. You'll still see in-app alerts.
        </p>
      </div>
    );
  }

  if (permission === 'granted') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800">
        <p className="text-sm flex items-center gap-2">
          ✅ Browser notifications enabled
        </p>
      </div>
    );
  }

  if (permission === 'denied') {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
        <p className="text-sm">
          🔕 Notifications blocked. Enable them in browser settings to receive alerts.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-blue-800">
          🔔 Enable browser notifications to receive clutch alerts even when this tab is in the background.
        </p>
        <button
          onClick={onRequestPermission}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
        >
          Enable Notifications
        </button>
      </div>
    </div>
  );
}

export default NotificationPermission;
