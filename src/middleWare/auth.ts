import type { NextFunction, Request, Response } from "express";
import { deactivedResponse, errorResponse, notFoundResponse, unauthorizedResponse } from "../utility/sendReequest";
import jwt, { type JwtPayload } from "jsonwebtoken"
import config from "../config/env";
import { pool } from "../db";
import commonAuth from "./commonAuth";


//& authorization for get all users/profiles
const isAuth = (...roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // console.log('header', req.headers)
     const result = await commonAuth(req, res, roles)
     if(!result){
      return
     }
      next();
    }
    catch (error: any) {
      return errorResponse(res, error.message, error)
    }
  }
}


//& authorization for get single user
const isSelf = (...self: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {

      //* users exists(url)
      const { id } = req.params
      console.log('param id: ', id)

      const is_user = await pool.query(`
      SELECT * FROM users
      WHERE id = $1
    `, [id])

      if (is_user.rows.length === 0) {
        return notFoundResponse(res)
      }

      const token = req.headers.authorization;

      //* token exists
      if (!token) {
        return unauthorizedResponse(res)
      }


      //* verify token
      const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload
      console.log('decoded ', decoded)

      const isUser = await pool.query(`
        SELECT * FROM users WHERE email = $1
    `, [decoded.email])

      console.log("token user id : ", isUser.rows[0].id)

      //* user exists (token)
      if (isUser.rows.length === 0) {
        return notFoundResponse(res)
      }

      const role = isUser.rows[0].role

      //* user active or not
      if (!isUser.rows[0].is_active) {
        return deactivedResponse(res, role, {})
      }

      req.user = decoded

      if (!self.includes(role)) {
        return unauthorizedResponse(res)
      }

      if ((role === 'user') && String(id) !== String(isUser.rows[0].id)) {
        return unauthorizedResponse(res)
      }


      next()

    }
    catch (error: any) {
      return errorResponse(res, error.message, error)
    }
  }
}


const isSelfProfile = (...self: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params
      const authorizedResult = await commonAuth(req, res, self)
      if (!authorizedResult) {
        return
      }

      const profile = await pool.query(`
        SELECT * FROM profiles WHERE id = $1
      `, [id])

      if (profile.rows.length === 0) {
        return notFoundResponse(res)
      }

      const role = req.user?.role
      const userId = String(req.user?.id)
      const profileUserId = String(profile.rows[0].user_id)

      if (role === 'user' && profileUserId !== userId) {
        return unauthorizedResponse(res)
      }

      next()
    }
    catch (error: any) {
      return errorResponse(res, error.message, error)
    }
  }
}


const isUpdateProfile = (...self: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params
      const authorizedResult = await commonAuth(req, res, self)
      if (!authorizedResult) {
        return
      }

      const profile = await pool.query(`
        SELECT * FROM profiles WHERE id = $1
      `, [id])

      if (profile.rows.length === 0) {
        return notFoundResponse(res)
      }

      const role = req.user?.role
      const userId = String(req.user?.id)
      const profileUserId = String(profile.rows[0].user_id)

      if ((role === 'user' || role === 'moderator') && profileUserId !== userId) {
        return unauthorizedResponse(res)
      }

      next()
    }
    catch (error: any) {
      return errorResponse(res, error.message, error)
    }
  }
}


const isSelfOrAdminProfile = (...self: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params
      const authorizedResult = await commonAuth(req, res, self)
      if (!authorizedResult) {
        return
      }

      const profile = await pool.query(`
        SELECT * FROM profiles WHERE id = $1
      `, [id])

      if (profile.rows.length === 0) {
        return notFoundResponse(res)
      }

      const role = req.user?.role
      const userId = String(req.user?.id)
      const profileUserId = String(profile.rows[0].user_id)

      if ((role === 'user' || role === 'moderator') && profileUserId !== userId) {
        return unauthorizedResponse(res)
      }

      next()
    }
    catch (error: any) {
      return errorResponse(res, error.message, error)
    }
  }
}


//& authorization for update 
const isUpdate = (...self: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {

      //* users exists(url)
      const { id } = req.params
      console.log('param id: ', id)

      const is_user = await pool.query(`
      SELECT * FROM users
      WHERE id = $1
    `, [id])

      const paramRole = is_user.rows[0].role
      console.log("param role : ", paramRole)

      if (is_user.rows.length === 0) {
        return notFoundResponse(res)
      }

      const token = req.headers.authorization;

      //* token exists
      if (!token) {
        return unauthorizedResponse(res)
      }


      //* verify token
      const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload
      console.log('decoded ', decoded)

      const isUser = await pool.query(`
        SELECT * FROM users WHERE email = $1
    `, [decoded.email])

      const tokenRole = isUser.rows[0].role
      console.log('token role : ', tokenRole)
      console.log("token user id : ", isUser.rows[0].id)

      //* user exists (token)
      if (isUser.rows.length === 0) {
        return notFoundResponse(res)
      }

      const role = isUser.rows[0].role

      //* user active or not
      if (!isUser.rows[0].is_active) {
        return deactivedResponse(res, role, {})
      }

      req.user = decoded

      if (!self.includes(role)) {
        return unauthorizedResponse(res)
      }

      if (tokenRole === 'moderator' && paramRole === 'admin') {
        return unauthorizedResponse(res)
      }

      if ((role === 'user') && String(id) !== String(isUser.rows[0].id)) {
        return unauthorizedResponse(res)
      }


      next()

    }
    catch (error: any) {
      return errorResponse(res, error.message, error)
    }
  }
}


//& authorization for delete
const isSelfOrAdmin = (...self: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {

      //* users exists(url)
      const { id } = req.params
      console.log('param id: ', id)

      const is_user = await pool.query(`
      SELECT * FROM users
      WHERE id = $1
    `, [id])

      if (is_user.rows.length === 0) {
        return notFoundResponse(res)
      }

      const token = req.headers.authorization;

      //* token exists
      if (!token) {
        return unauthorizedResponse(res)
      }


      //* verify token
      const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload
      console.log('decoded ', decoded)

      const isUser = await pool.query(`
        SELECT * FROM users WHERE email = $1
    `, [decoded.email])

      console.log("token user id : ", isUser.rows[0].id)

      //* user exists (token)
      if (isUser.rows.length === 0) {
        return notFoundResponse(res)
      }

      const role = isUser.rows[0].role

      //* user active or not
      if (!isUser.rows[0].is_active) {
        return deactivedResponse(res, role, {})
      }

      req.user = decoded

      if (!self.includes(role)) {
        return unauthorizedResponse(res)
      }

      if ((role === 'user' || role === 'moderator') && String(id) !== String(isUser.rows[0].id)) {
        return unauthorizedResponse(res)
      }

      next()

    }
    catch (error: any) {
      return errorResponse(res, error.message, error)
    }
  }
}



export const authorized = {
  isAuth,
  isSelf,
  isSelfOrAdmin,
  isUpdate,
  isSelfProfile,
  isSelfOrAdminProfile,
  isUpdateProfile,
}