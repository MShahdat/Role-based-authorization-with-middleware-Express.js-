import { Pool } from "pg"
import config from "../config/env"

export const pool = new Pool({
  connectionString: config.connectionString
})


export const initBD = async () => {

  try {
    await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(40),
      email VARCHAR(30) UNIQUE NOT NULL,
      password TEXT NOT NULL,
      age INT,
      role VARCHAR(10) DEFAULT 'user',
      is_active BOOLEAN DEFAULT TRUE,
      create_at TIMESTAMP DEFAULT NOW(),
      update_at TIMESTAMP DEFAULT NOW()
    )    
  `)


    await pool.query(`
    CREATE TABLE  IF NOT EXISTS profiles (
      id SERIAL PRIMARY KEY,
      user_id INT UNIQUE REFERENCES users (id) ON DELETE CASCADE,

      bio TEXT,
      phone VARCHAR(20),
      gender VARCHAR(20),

      is_active BOOLEAN DEFAULT TRUE,
      create_at TIMESTAMP DEFAULT NOW(),
      update_at TIMESTAMP DEFAULT NOW()

    )
  `)


    await pool.query(`
    CREATE TABLE IF NOT EXISTS posts (
      id SERIAL PRIMARY KEY,

      profile_id INT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      description TEXT,
      file TEXT[] DEFAULT '{}',
      like_count INT DEFAULT 0,
      comments TEXT[] DEFAULT '{}',
      share_count INT DEFAULT 0,

      create_at TIMESTAMP DEFAULT NOW(),
      update_at TIMESTAMP DEFAULT NOW()
    )
  `)
    console.log('database connected successflly!')
  } catch (error) {
    console.log(error)
  }
}


