/**
 * NBA Clutch Alert - Main Application Component
 */

import { useEffect } from 'react';
import { Header } from './components/Header';
import { GameCard } from './components/GameCard';
import { FavoritesPanel } from './components/FavoritesPanel';
import { ToastContainer } from './components/Toast';
import { NotificationPermission } from './components/NotificationPermission';
import { SettingsPanel } from './components/SettingsPanel';
import { useSocket } from './hooks/useSocket';
import { useFavorites } from './hooks/useFavorites';
import { useNotifications } from './hooks/useNotifications';

function App() {
  const { isConnected, liveGames, allGames, clutchAlerts, dismissAlert } = useSocket();
  const { favorites, toggleAllTeams, toggleTeam, shouldNotifyForGame, isTeamFavorite } = useFavorites();
  const { permission, supported, requestPermission, notifyClutchGame } = useNotifications();

  useEffect(() => {
    clutchAlerts.forEach(alert => {
      if (shouldNotifyForGame(alert)) {
        notifyClutchGame(alert);
      }
    });
  }, [clutchAlerts, shouldNotifyForGame, notifyClutchGame]);

  const filteredAlerts = clutchAlerts.filter(shouldNotifyForGame);

  const liveGamesData = allGames.filter(g => g.status === 'live');
  const scheduledGames = allGames.filter(g => g.status === 'scheduled');
  const finalGames = allGames.filter(g => g.status === 'final');

  const sortedLiveGames = [...liveGamesData].sort((a, b) => {
    const aClutch = a.clutchInfo?.isClutch ? 1 : 0;
    const bClutch = b.clutchInfo?.isClutch ? 1 : 0;
    return bClutch - aClutch;
  });

  const checkFavorite = (game) => 
    isTeamFavorite(game.homeTeam.id) || isTeamFavorite(game.awayTeam.id);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header isConnected={isConnected} />
      
      <ToastContainer alerts={filteredAlerts} onDismiss={dismissAlert} />
      
      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <NotificationPermission 
              permission={permission}
              supported={supported}
              onRequestPermission={requestPermission}
            />
            
            {/* Live Games Section */}
            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                Live Games
                <span className="text-sm font-normal text-gray-500">
                  ({liveGamesData.length} active)
                </span>
              </h2>
              
              {liveGamesData.length === 0 ? (
                <div className="bg-white rounded-xl shadow-md p-8 text-center">
                  <p className="text-gray-500 text-lg">
                    {isConnected 
                      ? '🏀 No live games at the moment'
                      : '⏳ Connecting to server...'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {sortedLiveGames.map(game => (
                    <GameCard 
                      key={game.id} 
                      game={game}
                      isFavorite={checkFavorite(game)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Scheduled Games Section */}
            {scheduledGames.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  📅 Upcoming Games
                  <span className="text-sm font-normal text-gray-500">
                    ({scheduledGames.length})
                  </span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {scheduledGames.map(game => (
                    <GameCard 
                      key={game.id} 
                      game={game}
                      isFavorite={checkFavorite(game)}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Final Games Section */}
            {finalGames.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  ✅ Completed Games
                  <span className="text-sm font-normal text-gray-500">
                    ({finalGames.length})
                  </span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {finalGames.map(game => (
                    <GameCard 
                      key={game.id} 
                      game={game}
                      isFavorite={checkFavorite(game)}
                    />
                  ))}
                </div>
              </section>
            )}

            {allGames.length === 0 && isConnected && (
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <p className="text-gray-500 text-lg">
                  🏀 No games scheduled for today. Check back later!
                </p>
              </div>
            )}
          </div>
          
          <div className="space-y-6">
            <FavoritesPanel 
              favorites={favorites}
              onToggleAllTeams={toggleAllTeams}
              onToggleTeam={toggleTeam}
            />
            
            <SettingsPanel />
            
            <div className="bg-white rounded-xl shadow-md p-4">
              <h3 className="font-semibold text-gray-800 mb-2">📖 How It Works</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• A game is <span className="font-bold text-red-600">CLUTCH</span> when it's in the 3rd or 4th quarter</li>
                <li>• And the score difference is 10 points or less</li>
                <li>• You'll receive notifications for your favorite teams</li>
                <li>• Or all teams if "All Teams" is selected</li>
              </ul>
            </div>

            <div className="bg-orange-50 rounded-xl shadow-md p-4 border border-orange-200">
              <h3 className="font-semibold text-orange-800 mb-2">📡 Data Source</h3>
              <p className="text-sm text-orange-700">
                Live data from the official NBA API. Games update every 30 seconds.
              </p>
            </div>
          </div>
        </div>
      </main>
      
      <footer className="text-center py-6 text-gray-500 text-sm">
        NBA Clutch Alert • Real-time NBA data • Built with React & Socket.io
      </footer>
    </div>
  );
}

export default App;
