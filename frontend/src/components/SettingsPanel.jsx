/**
 * Settings panel for configuring clutch threshold
 */

import { useState, useEffect } from 'react';
import { getThreshold, setThreshold as saveThreshold } from '../services/api';

export function SettingsPanel() {
  const [threshold, setThreshold] = useState(10);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getThreshold()
      .then(data => setThreshold(data.threshold))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveThreshold(threshold);
    } catch (error) {
      console.error('Failed to save threshold:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="p-4 bg-gray-50 border-b">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          ⚙️ Settings
        </h2>
      </div>
      
      <div className="p-4">
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            Clutch Threshold (points difference)
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="1"
              max="20"
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              disabled={loading}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <span className="w-12 text-center font-bold text-orange-600 text-lg">
              {threshold}
            </span>
          </div>
          <p className="text-xs text-gray-500">
            Games will be marked as "clutch" when the score difference is {threshold} points or less.
          </p>
          <button
            onClick={handleSave}
            disabled={saving || loading}
            className="w-full mt-2 px-4 py-2 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Saving...' : 'Save Threshold'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SettingsPanel;
