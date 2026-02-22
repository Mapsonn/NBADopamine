# 🏀 NBA Clutch Alert

A real-time web application that notifies users when NBA games become close during the late stages. Never miss an exciting finish again!

![Tech Stack](https://img.shields.io/badge/React-18.2-blue) ![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![Socket.io](https://img.shields.io/badge/Socket.io-4.7-black) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-cyan)

## 📖 What It Does

NBA Clutch Alert monitors live NBA games and sends real-time notifications when games become exciting "clutch" situations. Get alerted when your favorite teams are in close games during crunch time!

### 🎯 Clutch Definition

A game is considered **CLUTCH** when:
- The game is in the **3rd or 4th quarter**
- The score difference is **10 points or less** (configurable)

When these conditions are met, you'll receive a notification like:

```
Close Game Alert 🚨
Lakers vs Celtics is within 7 points in the 4th quarter.
```

## 🏗️ Architecture

### Real-Time Data Flow

```
NBA Service → Scheduler → Clutch Detector → Socket.io → React Client → Notification
```

1. **NBA Service** (`nbaService.js`): Fetches live game data (mock implementation ready for real API integration)
2. **Scheduler** (`scheduler.js`): Background worker polling every 30 seconds
3. **Clutch Detector** (`clutchDetector.js`): Analyzes games for clutch conditions
4. **Socket.io** (`socket.js`): Real-time WebSocket communication
5. **React Client**: Receives updates and displays UI
6. **Notifications**: Browser Notifications API + in-app toasts

### Tech Stack

| Layer | Technology |
|-------|------------|
| Backend Runtime | Node.js |
| Backend Framework | Express |
| Real-time | Socket.io |
| Frontend | React 18 (Vite) |
| Styling | Tailwind CSS |
| Notifications | Browser Notifications API |

## ⭐ Favorites System

Users can customize which games trigger notifications:

### All Teams Mode
- Toggle "All Teams" to receive alerts for **any** clutch game
- Perfect for basketball enthusiasts who don't want to miss any action

### Specific Teams
- Uncheck "All Teams" to select specific favorite teams
- Only receive notifications when your favorites are involved
- Preferences persist in `localStorage`

### Rules
- If **All Teams** selected → Notify for any clutch game
- If **favorites** selected → Only notify if one of the teams is in favorites

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd NBADopamine
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the backend server** (Terminal 1)
   ```bash
   cd backend
   npm start
   ```
   Server runs on `http://localhost:3001`

2. **Start the frontend** (Terminal 2)
   ```bash
   cd frontend
   npm run dev
   ```
   App runs on `http://localhost:5173`

3. **Open your browser** and navigate to `http://localhost:5173`

4. **Enable browser notifications** when prompted for the full experience

## 📁 Project Structure

```
NBADopamine/
├── backend/
│   ├── server.js          # Express server entry point
│   ├── socket.js          # Socket.io configuration
│   ├── scheduler.js       # Background game monitor
│   ├── clutchDetector.js  # Clutch game detection logic
│   ├── nbaService.js      # NBA API abstraction (mock)
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main application component
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── GameCard.jsx
│   │   │   ├── FavoritesPanel.jsx
│   │   │   ├── Toast.jsx
│   │   │   ├── NotificationPermission.jsx
│   │   │   └── SettingsPanel.jsx
│   │   ├── hooks/
│   │   │   ├── useSocket.js
│   │   │   ├── useFavorites.js
│   │   │   └── useNotifications.js
│   │   └── services/
│   │       ├── socket.js
│   │       ├── notification.js
│   │       └── api.js
│   ├── index.html
│   ├── tailwind.config.js
│   └── package.json
│
└── README.md
```

## ⚙️ Configuration

### Clutch Threshold

The default threshold is **10 points**. You can adjust this in the Settings panel in the UI, or via the API:

```bash
# Get current threshold
curl http://localhost:3001/api/settings/threshold

# Set new threshold
curl -X POST http://localhost:3001/api/settings/threshold \
  -H "Content-Type: application/json" \
  -d '{"threshold": 15}'
```

### Polling Interval

The scheduler polls for new games every **30 seconds**. Modify `POLL_INTERVAL` in `scheduler.js` to adjust.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| GET | `/api/teams` | Get all NBA teams |
| GET | `/api/games` | Get current live games |
| GET | `/api/settings/threshold` | Get clutch threshold |
| POST | `/api/settings/threshold` | Set clutch threshold |

## 🔔 WebSocket Events

| Event | Direction | Payload | Description |
|-------|-----------|---------|-------------|
| `live-games` | Server → Client | `Game[]` | All current live games |
| `clutch-game` | Server → Client | `ClutchGame` | New clutch game detected |
| `subscribe-teams` | Client → Server | `number[]` | Subscribe to specific teams |

## 📡 Data Source

This app uses the **official NBA API** for live game data:

```
https://cdn.nba.com/static/json/liveData/scoreboard/todaysScoreboard_00.json
```

The API provides:
- All games scheduled for today
- Live scores updated in real-time
- Game status (scheduled, live, final)
- Team records (wins/losses)
- Quarter and time remaining

### Game Statuses
- `gameStatus: 1` → Scheduled (not started)
- `gameStatus: 2` → Live (in progress)
- `gameStatus: 3` → Final (completed)

## ✨ Features

- ✅ Real-time game monitoring via WebSockets
- ✅ Browser notifications for clutch alerts
- ✅ In-app toast notifications
- ✅ Favorite teams selection with localStorage persistence
- ✅ Configurable clutch threshold
- ✅ Duplicate alert prevention
- ✅ Beautiful, responsive UI with Tailwind CSS
- ✅ Visual indicators for clutch games (glow effect)
- ✅ Connection status indicator

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project however you'd like!
