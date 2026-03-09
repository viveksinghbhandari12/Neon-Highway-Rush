import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

let pool = null

export const createConnection = async () => {
  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '@Booper2005',
      database: process.env.DB_NAME || 'racing_game',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    })

    // Test connection
    const connection = await pool.getConnection()
    console.log('✅ Database connected successfully')
    connection.release()

    return pool
  } catch (error) {
    console.error('❌ Database connection failed:', error.message)
    console.error('Please make sure MySQL is running and the database exists.')
    console.error('Run the schema.sql file to create the database and table.')
    throw error
  }
}

export const getPool = () => {
  if (!pool) {
    throw new Error('Database pool not initialized. Call createConnection() first.')
  }
  return pool
}

