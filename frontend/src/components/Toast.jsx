/**
 * Toast notification component for clutch alerts
 */

export function Toast({ alert, onDismiss }) {
  const { homeTeam, awayTeam, quarter, clutchInfo } = alert;
  const quarterText = quarter === 3 ? '3rd' : '4th';

  return (
    <div className="toast-enter bg-white rounded-xl shadow-2xl overflow-hidden max-w-sm border-l-4 border-red-500">
      <div className="bg-red-500 text-white px-4 py-2 flex items-center justify-between">
        <span className="font-bold flex items-center gap-2">
          🚨 Close Game Alert
        </span>
        <button 
          onClick={() => onDismiss(alert.id)}
          className="text-white hover:text-red-200 text-xl leading-none"
        >
          ×
        </button>
      </div>
      
      <div className="p-4">
        <p className="text-gray-800 font-medium">
          <span className="font-bold">{homeTeam.name}</span> vs{' '}
          <span className="font-bold">{awayTeam.name}</span>
        </p>
        <p className="text-gray-600 text-sm mt-1">
          is within <span className="font-bold text-red-600">{clutchInfo.scoreDifference} points</span> in the {quarterText} quarter.
        </p>
        <p className="text-xs text-gray-400 mt-2">
          {homeTeam.score} - {awayTeam.score}
        </p>
      </div>
    </div>
  );
}

export function ToastContainer({ alerts, onDismiss }) {
  if (alerts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3">
      {alerts.map(alert => (
        <Toast key={`${alert.id}-${alert.timestamp}`} alert={alert} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

export default ToastContainer;
