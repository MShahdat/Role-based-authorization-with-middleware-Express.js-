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
  /*
    query(`
      UPDATE users 
      SET 
      name = $1, password = $2, age = $3,
      update_at = NOW()
      WHERE id = $4
      RETURNING *
    `, [name, password, age, id])
  */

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

  const isUser = await pool.query(`
      SELECT * FROM users 
      WHERE id = $1  
    `, [id])


    if(isUser.rows.length === 0){
      return false
    }
  const result = await pool.query(`
      DELETE from users 
      WHERE id = $1
    `, [id])
  return result
}




export const userService = {
  getAllUsersFromDB,
  getUserFromDB,
  updateUserIntoDB,
  deleteUserFromDB,
}