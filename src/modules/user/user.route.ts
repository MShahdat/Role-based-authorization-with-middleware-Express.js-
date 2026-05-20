import { Router } from "express";
import { userController } from "./user.controller";
import { USER_ROLES } from "../../utility/util";
import { authorized } from "../../middleWare/auth";


const router = Router()

const roles = USER_ROLES


//& GET ALL USERS
router.get('/', authorized.isAuth(roles.admin, roles.moderator), userController.getAllUsers)


//& GET SINGLE USER
router.get('/:id', authorized.isSelf(roles.admin, roles.moderator, roles.user), userController.getUser)


//& PUT USER
router.put('/:id', authorized.isUpdate(roles.admin, roles.moderator, roles.user), userController.updateUser)


//& DELETE USER
router.delete('/:id', authorized.isSelfOrAdmin(roles.admin, roles.moderator, roles.user), userController.deleteUser)




export const userRoute = router
