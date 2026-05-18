import { Router } from "express";
import { profileController } from "./profile.controller";


const route = Router()

route.post('/', profileController.createProfile)
route.get('/', profileController.getAllProfile)
route.get('/:id', profileController.getProfile)
route.delete('/:id', profileController.deleteProfile)
route.put('/:id', profileController.updateProfile)




export const profileRoute = route