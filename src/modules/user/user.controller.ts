import type { Request, Response } from "express"
import { errorResponse, notFoundResponse, notModifyResponse, successResponse } from "../../utility/sendReequest"
import { userService } from "./user.service"
import type { IUser } from "./user.interface"
import { pool } from "../../db"



//& GET ALL USERS
const getAllUsers = async (req: Request, res: Response) => {
  try {
    console.log('controller ', req.user)
    const result = await userService.getAllUsersFromDB();
    if (result.rows.length === 0) {
      return notFoundResponse(res)
    }
    return successResponse(res, 'users retrive successfully!', result.rows)
  }

  catch (error: any) {
    // console.log(error)
    return errorResponse(res, error.message, error)
  }
}


//& GET SINGLE USER
const getUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    // console.log(id)

    const result = await userService.getUserFromDB(id as string)

    if(result.rows.length === 0){
      return notFoundResponse(res)
    }

    return successResponse(res, "user retrive successfully!", result.rows[0])

  } catch (error: any) {
    return errorResponse(res, error.message, error)
  }
}


//& UPDATE USER
const updateUser = async (req: Request, res: Response) => {
  
  try {
    const { id } = req.params
    const body = {...req.body}

    if(body.email){
      throw new Error("Email can't be modified! Remove email from body")
    }

    const result = await userService.updateUserIntoDB(body as IUser, id as string)
    
    if(result.rows.length === 0){
      return notFoundResponse(res)
    }

    return successResponse(res, 'users updated successfully!', result.rows[0])

  } catch (error: any) {
    return errorResponse(res, error.message, error)
  }
}


//& DELETE USER
const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params

    
    const result = await userService.deleteUserFromDB(id as string)

    if(!result){
      return notFoundResponse(res);
    }

    if (result.rowCount === 0) {
      throw new Error("internal error!!")
    }

    return successResponse(res, "user deleted successfully!", result.rows)
  }

  catch (error: any) {
    console.log(error)
    return errorResponse(res, error.message, error)
  }
}


export const userController = {
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
}