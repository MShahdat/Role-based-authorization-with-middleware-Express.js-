import { Router } from "express";
import { authController } from "./authController";


const router = Router()


router.post('/register', authController.createUser)
router.post('/login', authController.loginUser)
router.post('/refresh-token', authController.refreshToken)




export const authRouter = router