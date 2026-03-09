# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm run install:all
```

This will install dependencies for:
- Root project (concurrently for running both servers)
- Client (React + Vite + Tailwind)
- Server (Express + MySQL)

## Step 2: Database Setup

### Option A: Using MySQL Command Line

```bash
mysql -u root -p < database/schema.sql
```

### Option B: Manual Setup

1. Open MySQL:
   ```bash
   mysql -u root -p
   ```

2. Run the schema:
   ```sql
   source database/schema.sql
   ```

   Or copy and paste the contents of `database/schema.sql` into your MySQL client.

## Step 3: Configure Environment

1. Copy the example env file:
   ```bash
   cp server/.env.example server/.env
   ```

2. Edit `server/.env` with your MySQL credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password_here
   DB_NAME=racing_game
   PORT=5000
   ```

## Step 4: Run the Application

### Development Mode (Recommended)

Run both client and server:
```bash
npm run dev
```

- Client: http://localhost:3000
- Server: http://localhost:5000

### Separate Terminals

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

## Troubleshooting

### Database Connection Error

If you see "Database connection failed":
1. Make sure MySQL is running
2. Verify credentials in `server/.env`
3. Ensure the database exists (run `schema.sql`)

### Port Already in Use

- Client port (3000): Edit `client/vite.config.js`
- Server port (5000): Edit `PORT` in `server/.env`

### Module Not Found Errors

Make sure you've run `npm run install:all` in the root directory.

## Testing the Game

1. Open http://localhost:3000 in your browser
2. Click "START GAME"
3. Use arrow keys to move, SPACE for nitro
4. Try to survive as long as possible!
5. Submit your score to see the leaderboard

Enjoy! 🏎️

