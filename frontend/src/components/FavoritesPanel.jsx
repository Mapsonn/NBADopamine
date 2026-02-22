/**
 * Favorites panel for selecting teams to follow
 */

import { useState, useEffect } from 'react';
import { fetchTeams } from '../services/api';

export function FavoritesPanel({ favorites, onToggleAllTeams, onToggleTeam }) {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    fetchTeams()
      .then(setTeams)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div 
        className="p-4 bg-gray-50 border-b cursor-pointer flex items-center justify-between"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          ⭐ Favorite Teams
        </h2>
        <span className="text-gray-500 text-xl">
          {isExpanded ? '▲' : '▼'}
        </span>
      </div>
      
      <div className={`transition-all duration-300 ${isExpanded ? 'max-h-96' : 'max-h-0'} overflow-hidden`}>
        <div className="p-4 space-y-4">
          <label className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg cursor-pointer hover:bg-orange-100 transition-colors">
            <input
              type="checkbox"
              checked={favorites.allTeams}
              onChange={onToggleAllTeams}
              className="w-5 h-5 text-orange-600 rounded focus:ring-orange-500"
            />
            <span className="font-medium text-gray-800">
              🌟 All Teams (notify for any clutch game)
            </span>
          </label>
          
          {!favorites.allTeams && (
            <div className="border-t pt-4">
              <p className="text-sm text-gray-500 mb-3">
                Select specific teams to follow:
              </p>
              
              {loading ? (
                <div className="text-center text-gray-400">Loading teams...</div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                  {teams.map(team => (
                    <label
                      key={team.id}
                      className={`
                        flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors
                        ${favorites.teams.includes(team.id) 
                          ? 'bg-orange-100 text-orange-800' 
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-700'}
                      `}
                    >
                      <input
                        type="checkbox"
                        checked={favorites.teams.includes(team.id)}
                        onChange={() => onToggleTeam(team.id)}
                        className="w-4 h-4 text-orange-600 rounded focus:ring-orange-500"
                      />
                      <span className="text-sm font-medium truncate">{team.name}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      <div className="px-4 py-2 bg-gray-50 border-t text-sm text-gray-600">
        {favorites.allTeams 
          ? '📢 Receiving alerts for all teams' 
          : `📢 Following ${favorites.teams.length} team${favorites.teams.length !== 1 ? 's' : ''}`}
      </div>
    </div>
  );
}

export default FavoritesPanel;
