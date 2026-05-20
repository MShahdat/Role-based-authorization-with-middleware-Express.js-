import { pool } from "../../db";


const createPostIntoDB = async (payload: any) => {

  console.log("request body: ", payload)
  try {
    const { profile_id } = payload;

    console.log("profile id: ", profile_id)
    const isProfile = await pool.query(`
      SELECT * FROM profiles WHERE id = $1
    `, [profile_id])

    console.log('reslult ', isProfile.rows.length)

    if (isProfile.rows.length === 0) {
      return false
    }

    const keys = Object.keys(payload)
    const values = Object.values(payload)
    const cols = keys.join(", ")

    const placeholder = keys.map((_, idx) => `$${idx + 1}`).join(", ")
    // console.log(placeholder)

    const result = await pool.query(`
        INSERT INTO posts (${cols})
        VALUES (${placeholder})
        RETURNING * 
      `, values)

    // console.log(result)
    return result

  }
  catch (error) {
    throw new Error("internal error!!")
  }
}



const getAllPostsFromDB = async () => {
  try {
    const result = await pool.query(`
      SELECT * FROM posts   
    `)
    return result
  } catch (error: any) {
    throw new Error("internal error!!")
  }
}



const getSingleProfilePostFromDB = async (id: string) => {
  try {
    console.log('id ....', id)
    const isProfile = await pool.query(`
      SELECT * FROM profiles WHERE id = $1 
    `, [id])

    if (isProfile.rows.length === 0) {
      return false
    }
    
    const result = await pool.query(`
    SELECT * FROM posts WHERE profile_id = $1
   `, [id])

   return result

  } catch (error: any) {
    throw new Error(error.message)
  }
}


const getSinglePostFromDB = async (id: string) => {
  try {
    const result = await pool.query(`
      SELECT * FROM posts WHERE id = $1
    `, [id])
    
    if(result.rows.length === 0){
      return false
    }

    return result

  } catch (error: any) {
    throw new Error(error.message)
  }
}


const deletePostFromDB = async (id: string) => {
  try {
    const reslut = await pool.query(`
      DELETE FROM posts WHERE id = $1
    `, [id])

    return reslut
  } catch (error:any) {
    throw new Error(error.message)
  }
}



const updatePostFromDB = async (payload: any, id: string) => {

try {
    const keys = Object.keys(payload)
    const values = Object.values(payload)

    const placeholder = keys.map((key, idx) => `${key} = $${idx + 1}`).join(", ")

    values.push(id)

    const isPost = await pool.query(`
      SELECT * FROM posts 
      WHERE id = $1  
    `, [id])


    if(isPost.rows.length === 0){
      return false
    }

    const result = await pool.query(`
      UPDATE posts 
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


export const postsService = {
  createPostIntoDB,
  getAllPostsFromDB,
  getSingleProfilePostFromDB,
  getSinglePostFromDB,
  deletePostFromDB,
  updatePostFromDB,
}