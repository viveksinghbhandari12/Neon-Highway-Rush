import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { createConnection } from './database.js'
import scoreRoutes from './routes/scores.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Initialize database connection
createConnection()

// Routes
app.get("/", (req, res) => {
  res.send("Racing Game API is running 🚗")
})

app.use('/api/scores', scoreRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Racing Game API is running' })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})

