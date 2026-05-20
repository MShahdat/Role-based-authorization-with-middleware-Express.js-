import type { Request, Response } from "express";
import { deactivedResponse, notFoundResponse, unauthorizedResponse } from "../utility/sendReequest";
import config from "../config/env";
import jwt, { type JwtPayload } from "jsonwebtoken"
import { pool } from "../db";


const commonAuth = async (req: Request, res: Response, roles: string[]) => {
  const token = req.headers.authorization;
  // console.log("token ", token)

  //* token exists
  if (!token) {
    unauthorizedResponse(res)
    return false
  }

  //* verify token
  const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload
  // console.log('decoded ', decoded)


  const isUser = await pool.query(`
      SELECT * FROM users WHERE email = $1
    `, [decoded.email])


  // console.log(isUser.rows[0].is_active)

  //* user exists
  if (isUser.rows.length === 0) {
    notFoundResponse(res)
    return false
  }

  const role = isUser.rows[0].role // from database

  //* user active or not
  if (!isUser.rows[0].is_active) {
    deactivedResponse(res, role, {})
    return false
  }

  req.user = decoded
  // console.log(res)

  console.log("role of : ", role)

  if (!roles.includes(role)) {
    unauthorizedResponse(res)
    return false
  }
  return true
}

export default commonAuth