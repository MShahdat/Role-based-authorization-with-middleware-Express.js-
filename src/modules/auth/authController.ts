import type { Request, Response } from "express";
import { createResponse, deactivedResponse, errorResponse, successResponse } from "../../utility/sendReequest";
import { authService } from "./auth.service";




//& CREATE USERS
const createUser = async (req: Request, res: Response) => {
    // console.log(req.body)
    try {
      const body = req.body
      const result = await authService.createUserIntoDB(body)
      // console.log(result)

      return successResponse(res, 'Users created successfully', result.rows[0])
    } catch (error: any) {
      return errorResponse(res, error.message, error)
    }
}



//& LOGIN USER
const loginUser = async (req: Request, res: Response) => {

  try {
    const result = await authService.loginUserFromDB(req.body)
    res.cookie("refreshToken", result.refreshToken, {
      secure: false,  // in producton => true
      httpOnly: true,
      sameSite: "lax"
    })
    return successResponse(res, "Login successfully!", result)
    
  } catch (error: any) {
    return errorResponse(res, error.message, error)
  }

}



//& REFRESH TOKEN
const refreshToken = async (req: Request, res: Response) => {
  console.log('cookies', req.cookies)
  try {

    const result = await authService.generateRefreshToken(req.cookies.refreshToken)
    
    if(!result){
      return deactivedResponse(res)
    }

    return createResponse(res, "Access token generate successfully!")
  } 
  catch (error: any) {
    return errorResponse(res, error.message, error)
  }
}

export const authController = {
  createUser,
  loginUser,
  refreshToken,
}