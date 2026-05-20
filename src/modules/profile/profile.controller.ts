import type { Request, Response } from "express";
import { profileService } from "./profile.service";
import { errorResponse, notFoundResponse, successResponse } from "../../utility/sendReequest";
import { pool } from "../../db";



//& CREATE PROFILE
const createProfile = async (req: Request, res: Response) => {

  try {
    const body = req.body

    const result = await profileService.createProfileIntoDB(body)
    // console.log(result?.rows[0])

    return successResponse(res, 'User profile create successfully!', result?.rows[0])

  } catch (error: any) {
    return errorResponse(res, error.message, error)
  }
}


//& GET ALL PROFILE
const getAllProfile = async (req: Request, res: Response) => {
  try {
    const result = await profileService.getAllProfileFromDB();
    if (result.rows.length === 0) {
      return notFoundResponse(res)
    }
    return successResponse(res, 'Users profile retrive successfully!', result.rows)

  } catch (error: any) {
    errorResponse(res, error.message, error)
  }
}


//& GET SINGLE PROFILE
const getProfile = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    console.log('......', id)

    const result = await profileService.getProfileFromDB(id as string)
    // console.log('....len',result.rows.length)

    if (result.rows.length === 0) {
      return notFoundResponse(res)
    }

    return successResponse(res, 'User profile retrive successfully!', result.rows[0])
  }
  catch (error: any) {
    return errorResponse(res, error.message, error)
  }
}


//& UPDATE PROFILE
const updateProfile = async (req: Request, res: Response) => {
  try {

    const { id } = req.params
    const body = req.body


    const result = await profileService.updateProfileFromDB(body, id as string)

    
    if (!result) {
      return notFoundResponse(res)
    }

    return successResponse(res, "profile updated successfully!", result.rows[0])

  } catch (error: any) {
    return errorResponse(res, error.message, error)
  }
}


//& DELETE PROFILE
const deleteProfile = async (req: Request, res: Response) => {
  try {
    const { id } = req.params

    const isUser = await profileService.getProfileFromDB(id as string)

    console.log(isUser.rows)
    if (isUser.rows.length === 0) {
      return notFoundResponse(res)
    }

    const reslut = await profileService.deleteProfileFromDB(id as string)

    if (reslut.rowCount === 0) {
      return notFoundResponse(res)
    }

    return successResponse(res, "Profile deleted successfully!")

  } catch (error: any) {
    return errorResponse(res, error.message, error)
  }
}




export const profileController = {
  createProfile,
  getAllProfile,
  getProfile,
  updateProfile,
  deleteProfile,
}