import type { NextFunction, Request, Response } from "express";
import { deactivedResponse, errorResponse, notFoundResponse, unauthorizedResponse } from "../utility/sendReequest";
import jwt, { type JwtPayload } from "jsonwebtoken"
import config from "../config/env";
import { pool } from "../db";


const isAuth = (...roles : string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log(roles)
      // console.log(req.headers)
    const token = req.headers.authorization;

    //* token exists
    if (!token) {
      return unauthorizedResponse(res)
    }


    //* verify token
    const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload
    // console.log(decoded)
    const isUser = await pool.query(`
      SELECT * FROM users WHERE email = $1
    `, [decoded.email])


    //* user exists
    if (isUser.rows.length === 0) {
      return notFoundResponse(res)
    }

    //* user active or not
    // if(!isUser.rows[0].is_active){
    //   return deactivedResponse(res, {})
    // }
    req.user = decoded
    

    const role = isUser.rows[0].role
    console.log("role of ", role)

    if(!roles.includes(role)){
      return unauthorizedResponse(res)
    }


    next();
  
    } 
    catch (error:any) {
      return errorResponse(res, error.message, error)
    }
  }
}


export default isAuth