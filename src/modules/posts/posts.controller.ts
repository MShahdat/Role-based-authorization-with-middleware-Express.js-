import type { Request, Response } from "express"
import { errorResponse, notFoundResponse, successResponse } from "../../utility/sendReequest"
import { postsService } from "./posts.service"


//& CREATE POST
const createPost = async (req: Request, res: Response) => {
  // console.log('creating post....')
  const body = req.body
  try {
    const result = await postsService.createPostIntoDB(body)
    if(!result){
      return notFoundResponse(res)
    }
    console.log(result.rows)
    return successResponse(res, "post create successfully!", result.rows[0])

  } catch (error:any) {
    return errorResponse(res, error.message, error)
  }
}


//& GET ALL POSTS
const getAllPosts = async (req: Request, res: Response) => {
  try {
    const result = await postsService.getAllPostsFromDB();
    return successResponse(res, "all posts retrive successfully", result.rows)
  } 
  catch (error: any) {
    console.log(error)
    return errorResponse(res, error.message, error)
  }
}


//& GET SINGLE PROFILE POSTS
const getSingleProfilePost = async (req: Request, res: Response) => {
  try {
    const {id} = req.params
    const result = await postsService.getSingleProfilePostFromDB(id as string)

    if(!result){
      return notFoundResponse(res)
    }

    return successResponse(res, 'Posts retrive successfully!', result.rows)
  } 
  catch (error:any) {
    return errorResponse(res, error.message, error)
  }
}


//& GET SINGLE POST
const getSinglePost = async (req: Request, res: Response) => {

  try {
    const {id} = req.params
    const result = await postsService.getSinglePostFromDB(id as string)
    if(!result){
      return notFoundResponse(res)
    }

    return successResponse(res, 'post retrive successfully!', result.rows[0])
  } 
  catch (error:any) {
    
  }
}



//& DELETE POST
const deletePost = async (req: Request, res: Response) => {
  try {
    const {id} = req.params
    const result = await postsService.deletePostFromDB(id as string)
    
    if(result.rowCount === 0){
      return notFoundResponse(res)
    }

    return successResponse(res, 'post deleted successfully!')
  } 
  catch (error: any) {
    return errorResponse(res, error.message, error)
  }
}



//& UPDATE POST
const updatePost = async (req: Request, res: Response) => {

  try {
    const {id} = req.params
    const reslult = await postsService.updatePostFromDB( req.body, id as string)
    
    if(!reslult){
      return notFoundResponse(res)
    }

    return successResponse(res, 'post updated successfully!', reslult.rows[0])

  } catch (error: any) {
    return errorResponse(res, error.message, error)
  }

}

export const postsController = {
  createPost,
  getAllPosts,
  getSingleProfilePost,
  getSinglePost,
  deletePost,
  updatePost,
}
