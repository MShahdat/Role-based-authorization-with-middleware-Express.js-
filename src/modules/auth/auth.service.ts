import { pool } from "../../db"
import bcrypt from "bcrypt"
import jwt, { type JwtPayload } from "jsonwebtoken"
import config from "../../config/env"
import type { IUser } from "../user/user.interface"


//& CREATE USER
const createUserIntoDB = async (payload: IUser) => {

  const { password } = payload

  const hashPass = await bcrypt.hash(password, 11)
  // console.log("hash pass", hashPass)

  payload.password = hashPass;

  const keys = Object.keys(payload)
  const values = Object.values(payload)

  const cols = keys.join(", ")


  const placeholder = keys.map((_, idx) => `$${idx + 1}`).join(", ")
  // console.log(placeholder)
  const result = await pool.query(`
        INSERT INTO users (${cols})
        VALUES (${placeholder})
        RETURNING * 
      `, values)

  // console.log(result)
  delete result.rows[0].password
  return result
}



//& LOGIN USER
const loginUserFromDB = async (payload: any) => {

  try {
    const { email, password } = payload

    const isUser = await pool.query(`
      SELECT * FROM users WHERE email = $1
      `, [email])
    // console.log(isUser.rows[0])

    if (isUser.rows.length === 0) {
      throw new Error("Invalid Credential!")
    }

    const pass = isUser.rows[0].password
    const isMatch = await bcrypt.compare(password, pass)
    // console.log(isMatch)

    if (!isMatch) {
      throw new Error("Invalid Credential!")
    }

    
    //! Genereate JWT token
    const {id, name,role, is_active} = isUser.rows[0]
    const jwtPayload = {
      id, 
      name, 
      email, 
      role,
      is_active
    }

    console.log(jwtPayload)

    const accessToken = jwt.sign(jwtPayload, config.jwtSecret, {expiresIn: config.accessTokenExpire})
    
    const refreshToken = jwt.sign(jwtPayload, config.refreshSecret, {expiresIn: config.refreshTokenExpire})

    return {accessToken, refreshToken}

  } 
  catch (error: any) {
    throw new Error("Invalid Credential!")
  }

}



//& GENERATE REFRESH TOKEN
const generateRefreshToken = async (token: string) => {
  
  try {
    if(!token){
      throw new Error("Unauthorized access!!")
    }

    const decoded = jwt.verify(token, config.refreshSecret) as JwtPayload
    // console.log("decoded", decoded)

    const isUser = await pool.query (`
      SELECT * FROM users WHERE email = $1
    `, [decoded.email])


    if(isUser.rows.length === 0){
      throw new Error("User not found!")
    }


    if(!isUser.rows[0].is_active){
      throw new Error("User deactivated!")
    }


    //! Genereate JWT token
    const {id, name, role, email, is_active} = isUser.rows[0]

    const jwtPayload = {
      id, 
      name, 
      email, 
      role,
      is_active
    }

    console.log(jwtPayload)

    const accessToken = jwt.sign(jwtPayload, config.jwtSecret, {expiresIn: config.accessTokenExpire})
    return {accessToken}
  } 
  catch (error) {
    throw new Error("Internal Error!")
  }
}


export const authService = {
  createUserIntoDB,
  loginUserFromDB,
  generateRefreshToken,
}