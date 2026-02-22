/**
 * Game card component showing live game info
 */

export function GameCard({ game, isFavorite }) {
  const { homeTeam, awayTeam, quarter, timeRemaining, clutchInfo, status, statusText } = game;
  const isClutch = clutchInfo?.isClutch;
  const isLive = status === 'live';
  const isFinal = status === 'final';
  const isScheduled = status === 'scheduled';
  
  const quarterText = quarter === 1 ? '1st' :
                      quarter === 2 ? '2nd' :
                      quarter === 3 ? '3rd' : 
                      quarter === 4 ? '4th' : `OT${quarter - 4}`;

  const getStatusBadge = () => {
    if (isFinal) {
      return (
        <span className="text-xs font-medium text-gray-600 bg-gray-200 px-2 py-1 rounded">
          Final
        </span>
      );
    }
    if (isScheduled) {
      return (
        <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">
          {statusText || 'Scheduled'}
        </span>
      );
    }
    return (
      <span className="text-xs font-medium text-green-700 bg-green-100 px-2 py-1 rounded flex items-center gap-1">
        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        {quarterText} • {timeRemaining}
      </span>
    );
  };

  return (
    <div 
      className={`
        bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300
        ${isClutch ? 'ring-2 ring-red-500 clutch-glow' : 'hover:shadow-lg'}
        ${isFavorite ? 'border-l-4 border-orange-500' : ''}
        ${isFinal ? 'opacity-75' : ''}
      `}
    >
      {isClutch && (
        <div className="bg-red-500 text-white text-center py-1 text-sm font-semibold flex items-center justify-center gap-2">
          <span className="animate-pulse">🚨</span>
          CLUTCH GAME
          <span className="animate-pulse">🚨</span>
        </div>
      )}
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          {getStatusBadge()}
          {isClutch && (
            <span className="text-xs font-bold text-red-600">
              {clutchInfo.scoreDifference} pts diff
            </span>
          )}
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏠</span>
              <div>
                <span className="font-semibold text-gray-800">{homeTeam.name}</span>
                {homeTeam.wins !== undefined && (
                  <span className="text-xs text-gray-500 ml-2">
                    ({homeTeam.wins}-{homeTeam.losses})
                  </span>
                )}
              </div>
            </div>
            <span className={`text-3xl font-bold ${isLive ? 'text-gray-900' : 'text-gray-600'}`}>
              {homeTeam.score}
            </span>
          </div>
          
          <div className="border-t border-gray-100" />
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">✈️</span>
              <div>
                <span className="font-semibold text-gray-800">{awayTeam.name}</span>
                {awayTeam.wins !== undefined && (
                  <span className="text-xs text-gray-500 ml-2">
                    ({awayTeam.wins}-{awayTeam.losses})
                  </span>
                )}
              </div>
            </div>
            <span className={`text-3xl font-bold ${isLive ? 'text-gray-900' : 'text-gray-600'}`}>
              {awayTeam.score}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameCard;
