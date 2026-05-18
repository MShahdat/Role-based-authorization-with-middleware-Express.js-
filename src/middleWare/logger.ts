import type { NextFunction, Request, Response } from "express"
import fs from "fs"

const logger = (req : Request, res: Response, next: NextFunction) => {
  // console.log("Method => Url => Time ", req.method, req.url, Date.now())
  const log = `\nMethod : ${req.method}, Url : ${req.url}, Time : ${Date.now()}\n`
  // console.log(log)
  fs.appendFile("logger.txt", log, () => {})
  next()
}


export default logger