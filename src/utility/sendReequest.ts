import type { Response } from "express";



//& successfull response
export const successResponse = (res: Response, message: string, data?: any) => {
  const response = {
    success: true,
    message,
    StatusCode: 200,
    length: data?.length,
    data
    
  }

  res.status(200).json(response)
}



//& create response
export const createResponse = (res: Response, message: string, data?: any) => {
  const response = {
    success: true,
    message,
    StatusCode: 201,
    data
  }

  res.status(201).json(response)
}


//& notFound response
export const notFoundResponse = (res: Response) => {
  const response = {
    success: false,
    message : "Not Found!",
    StatusCode: 404,
    data: null
  }
  res.status(404).json(response)
}


// //& not modify response
export const notModifyResponse = (res: Response, message: string) => {
  const response = {
    success: false,
    message,
    StatusCode: 304,
  }
  res.status(304).json(response)
}



// //& error response
export const errorResponse = (res: Response, message: string, data?: any) => {
  const response = {
    success: false,
    message,
    StatusCode: 500,
    data
  }
  res.status(500).json(response)
}


//& unauthorized response
export const unauthorizedResponse = (res: Response, message?: string, data?: any) => {
  const response = {
    success: false,
    message : message || "Unauthorized access!",
    StatusCode: 401,
    data
  }
  res.status(401).json(response)
}



//& deactived response
export const deactivedResponse = (res: Response, role?: string, data?: any) => {
  const response = {
    success: false,
    message : `${role || ''} temporary deactivated!`,
    StatusCode: 403,
    data
  }
  res.status(403).json(response)
}