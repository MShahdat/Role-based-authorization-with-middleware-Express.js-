import { Router } from "express";
import { profileController } from "./profile.controller";
import { authorized } from "../../middleWare/auth";
import { USER_ROLES } from "../../utility/util";
import { postsController } from "../posts/posts.controller";


const route = Router()

const roles = USER_ROLES

route.post('/', profileController.createProfile)
route.get('/', authorized.isAuth(roles.admin, roles.moderator), profileController.getAllProfile)


route.post('/posts', postsController.createPost)
route.get('/posts', postsController.getAllPosts)
route.get('/posts/:id', postsController.getSinglePost)
route.delete('/posts/:id', postsController.deletePost)
route.put('/posts/:id', postsController.updatePost)

route.get('/:id', authorized.isSelfProfile(roles.admin, roles.moderator, roles.user), profileController.getProfile)
route.delete('/:id', authorized.isSelfOrAdminProfile(roles.admin, roles.moderator, roles.user), profileController.deleteProfile)
route.put('/:id', authorized.isUpdateProfile(roles.admin, roles.moderator, roles.user), profileController.updateProfile)
route.get("/:id/posts", postsController.getSingleProfilePost)





export const profileRoute = route