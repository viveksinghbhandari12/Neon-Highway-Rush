import express from 'express'
import { getPool } from '../database.js'


const router = express.Router()



// Submit a new score
router.post('/', async (req, res) => {
  try {
    const { player_name, score } = req.body

    // Validation
    if (!player_name || typeof player_name !== 'string' || player_name.trim().length === 0) {
      return res.status(400).json({ error: 'Player name is required' })
    }

    if (typeof score !== 'number' || score < 0) {
      return res.status(400).json({ error: 'Valid score is required' })
    }

    const pool = getPool()
    const [result] = await pool.execute(
      'INSERT INTO scores (player_name, score) VALUES (?, ?)',
      [player_name.trim().substring(0, 100), Math.floor(score)]
    )

    res.status(201).json({
      id: result.insertId,
      player_name: player_name.trim(),
      score: Math.floor(score),
      message: 'Score submitted successfully',
    })
  } catch (error) {
    console.error('Error submitting score:', error)
    res.status(500).json({ error: 'Failed to submit score' })
  }
})

// Get top leaderboard scores
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10
    const pool = getPool()

    const [rows] = await pool.query(
      `SELECT id, player_name, score, created_at 
       FROM scores 
       ORDER BY score DESC 
       LIMIT ${limit}`
    )

    res.json(rows)
  } catch (error) {
    console.error('Error fetching leaderboard:', error)
    res.status(500).json({ error: 'Failed to fetch leaderboard' })
  }
})

export default router

