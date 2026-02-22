/**
 * Header component with app title and connection status
 */

export function Header({ isConnected }) {
  return (
    <header className="bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🏀</span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">NBA Clutch Alert</h1>
              <p className="text-orange-100 text-sm">Real-time close game notifications</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span 
              className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'} animate-pulse`}
            />
            <span className="text-sm text-orange-100">
              {isConnected ? 'Live' : 'Connecting...'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
