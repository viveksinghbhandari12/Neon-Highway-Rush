# 🏎️ Neon Racing - Car Racing Game

A modern, browser-based car racing survival game built with React, Canvas API, Node.js, and MySQL.

## 🎮 Features

- **Smooth 60fps gameplay** using HTML5 Canvas
- **Neon cyberpunk aesthetic** with glowing effects
- **Dynamic difficulty** that increases over time
- **Nitro boost system** for temporary speed increase
- **Particle effects** on collisions
- **Leaderboard system** with MySQL backend
- **Responsive design** with Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Game Engine**: HTML5 Canvas API
- **Backend**: Node.js + Express
- **Database**: MySQL

## 📋 Prerequisites

- Node.js (v18 or higher)
- MySQL (v8 or higher)
- npm or yarn

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd car-racing-game
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up the database**
   ```bash
   # Login to MySQL
   mysql -u root -p
   
   # Run the schema file
   source database/schema.sql
   ```

4. **Configure environment variables**
   ```bash
   # Copy the example env file
   cp server/.env.example server/.env
   
   # Edit server/.env with your MySQL credentials
   ```

## 🎯 Running the Application

### Development Mode

Run both client and server concurrently:
```bash
npm run dev
```

Or run them separately:

**Terminal 1 - Client:**
```bash
cd client
npm run dev
```

**Terminal 2 - Server:**
```bash
cd server
npm run dev
```

The client will be available at `http://localhost:3000`
The server API will be available at `http://localhost:5000`

## 🎮 How to Play

1. **Start Menu**: Click "START GAME" to begin
2. **Controls**:
   - `←` `→` Arrow keys to move between lanes
   - `SPACE` to activate nitro boost
3. **Objective**: Avoid enemy cars and survive as long as possible
4. **Scoring**: Score increases based on speed and survival time
5. **Game Over**: Enter your name to submit your score to the leaderboard

## 📁 Project Structure

```
car-racing-game/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── game/          # Game engine
│   │   └── App.jsx
│   └── package.json
├── server/                # Express backend
│   ├── routes/            # API routes
│   ├── database.js        # MySQL connection
│   └── index.js           # Server entry point
├── database/              # Database schema
│   └── schema.sql
└── package.json
```

## 🎨 Game Features

### Visual Design
- Dark background with neon road markings
- Glowing car effects
- Particle explosions on collisions
- Motion blur effects
- Cyberpunk color scheme (cyan, pink, purple)

### Gameplay Mechanics
- **Lane System**: 3 lanes for navigation
- **Enemy Spawning**: Random enemy cars spawn from the top
- **Collision Detection**: Precise pixel-perfect collision detection
- **Difficulty Scaling**: Speed increases gradually with score
- **Nitro Boost**: Temporary speed boost with limited fuel

### UI Components
- Start menu with animated title
- Real-time HUD showing score, speed, and nitro
- Game over screen with score submission
- Top 10 leaderboard display

## 🔧 API Endpoints

### POST `/api/scores`
Submit a player score
```json
{
  "player_name": "Player1",
  "score": 5000
}
```

### GET `/api/scores?limit=10`
Get top leaderboard scores (default: 10)

## 🐛 Troubleshooting

### Database Connection Issues
- Ensure MySQL is running
- Verify database credentials in `server/.env`
- Make sure the database and table exist (run `schema.sql`)

### Port Already in Use
- Change the port in `client/vite.config.js` (client)
- Change `PORT` in `server/.env` (server)

## 📝 License

MIT License - feel free to use this project for learning and development!

## 🎯 Future Enhancements

- Power-ups (shields, slow-motion)
- Multiple car skins
- Sound effects and music
- Mobile touch controls
- Multiplayer mode
- Achievement system

---

Enjoy racing! 🏁

