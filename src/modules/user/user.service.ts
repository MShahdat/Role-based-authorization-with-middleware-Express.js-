import { pool } from "../../db"
import type { IUser } from "./user.interface"



const getAllUsersFromDB = async () => {
  const result = await pool.query(`
        SELECT * FROM users
      `)
  // console.log(result)

  result.rows.map(i => delete i.password)
  return result
}


const getUserFromDB = async (id: string) => {
  const result = await pool.query(`
      SELECT * FROM users
      WHERE id = $1
    `, [id])

  delete result.rows[0].password
  return result
}


const updateUserIntoDB = async (payload: IUser, id: string) => {
  let keys = Object.keys(payload)
  let values = Object.values(payload)

  values.push(id)

  const placeholder = keys.map((key, idx) => `${key} = ($${idx + 1})`).join(", ")

  const result = await pool.query(`
        UPDATE users 
        SET
        ${placeholder},
        update_at = NOW()
        WHERE id = $${values.length}
        RETURNING *
      `, values)

  delete result.rows[0].password
  return result
}


const deleteUserFromDB = async (id: string) => {
  const result = await pool.query(`
      DELETE from users 
      WHERE id = $1
    `, [id])

  delete result.rows[0].password
  return result
}




export const userService = {
  getAllUsersFromDB,
  getUserFromDB,
  updateUserIntoDB,
  deleteUserFromDB,
}