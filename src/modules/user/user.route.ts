import { Router } from "express";
import { userController } from "./user.controller";
import isAuth from "../../middleWare/auth";
import { USER_ROLES } from "../../utility/util";


const router = Router()

const roles = USER_ROLES


//& GET ALL USERS
router.get('/', isAuth(roles.admin, roles.moderator, roles.user), userController.getAllUsers)


//& GET SINGLE USER
router.get('/:id', userController.getUser)


//& PUT USER
router.put('/:id', userController.updateUser)


//& DELETE USER
router.delete('/:id', userController.deleteUser)




export const userRoute = router
