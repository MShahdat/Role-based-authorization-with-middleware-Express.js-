import { pool } from "../../db"


//& CREATE PROFILE
const createProfileIntoDB = async (payload: any) => {

  const keys = Object.keys(payload)
  const values = Object.values(payload)

  const { user_id } = payload

  const isUser = await pool.query(`
    SELECT * FROM users WHERE id = $1
  `, [user_id])

  // console.log(isUser.rows)

  if (isUser.rows.length === 0) {
    // console.log('user not found!')
    throw new Error("user not found")
  }
  
  const cols = keys.join(", ")
  const placeholder = keys.map((_, idx) => `$${idx + 1}`).join(", ")
  // console.log(cols, placeholder)

  const result = await pool.query(`
    INSERT INTO profiles (${cols})
    VALUES (${placeholder})
    RETURNING *
  `, values)

  return result
}


//& GET ALL PROFILE
const getAllProfileFromDB = async () => {

  try {
    const reslut = await pool.query(`
      SELECT * FROM profiles   
    `)

    // console.log(reslut.rows)
    return reslut
  }
  catch (error) {
    throw new Error("Internal Error!")
  }
}


//& GET SINGLE PROFILE
const getProfileFromDB = async (id: string) => {
  try {
    const result = await pool.query(`
      SELECT * FROM profiles WHERE id = $1
    `, [id])

    console.log('.....................', result.rows[0])
    return result

  } catch (error) {
    throw new Error("Internal error!")
  }
}


//& UPDATE PROFILE
const updateProfileFromDB = async (payload : any, id: string) => {
  try {

    const keys = Object.keys(payload)
    const values = Object.values(payload)

    const placeholder = keys.map((key, idx) => `${key} = $${idx + 1}`).join(", ")

    values.push(id)

    const isProfile = await pool.query(`
      SELECT * FROM profiles 
      WHERE id = $1  
    `, [id])


    if(isProfile.rows.length === 0){
      return false
    }

    const result = await pool.query(`
      UPDATE profiles 
      SET 
      ${placeholder},
      update_at = NOW()
      WHERE id = $${values.length}
      RETURNING *
    `, values)

    return result

  } catch (error: any) {
    throw new Error (error)
  }
}


//& DELETE PROFILE
const deleteProfileFromDB = async (id: string) => {
  try {
    const result = await pool.query(`
      DELETE FROM profiles 
      WHERE id = $1
    `, [id])

    return result
  } 
  catch (error) {
    throw new Error("Internal error!")
  }
}



export const profileService = {
  createProfileIntoDB,
  getAllProfileFromDB,
  getProfileFromDB,
  updateProfileFromDB,
  deleteProfileFromDB,
}