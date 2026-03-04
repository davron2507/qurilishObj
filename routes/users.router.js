import {Router} from "express";
import {basicAuth, isAdmin} from "../middleware/auth.js";
import { usersLogin, usersRegister, getAllUsers} from "../controllers/users.controller.js";

const usersRouter = new Router()

usersRouter.post('/login',basicAuth,  usersLogin)
usersRouter.post('/register',basicAuth,  isAdmin, usersRegister)
usersRouter.get('/',basicAuth,  isAdmin, getAllUsers)



export default usersRouter