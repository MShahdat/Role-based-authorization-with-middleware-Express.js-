
import express, { type Application, type Request, type Response } from "express";
import { userRoute } from "./modules/user/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRouter } from "./modules/auth/auth.route";
import logger from "./middleWare/logger";
import cookieParser from "cookie-parser";
import cors from "cors"


const app: Application = express()

app.use(express.json()) // json format
app.use(express.text()) // json format
app.use(express.urlencoded({ extended: true })) // encoded
app.use(logger)
app.use(cookieParser())
// app.use(cors())
app.use(cors({
  origin: "http://localhost:5000",
  credentials: true
}))




//& GET ROOT
app.get('/', (req: Request, res: Response) => {
  // res.send('Hello World!')
  // console.log(req)

  const response = {
    success: true,
    message: "Welcome to Express.js",
    author: "Shahdat Hossain" 
  }

  res.status(200).json(response)

})



app.use('/api/users', userRoute)
app.use('/api/profile', profileRoute)
app.use('/auth', authRouter)


// // Global Error Handling Middleware
// app.use((err, req, res, next) => {
//   console.error(err.stack); // Log the error

//   res.status(500).json({
//     success: false,
//     message: err.message || "Internal Server Error",
//   });
// });



export default app