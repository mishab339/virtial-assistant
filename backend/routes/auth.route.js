import express from 'express'
import { Login, logOut, signUp } from '../controller/auth.controller.js'

const authRouter = express.Router()
authRouter.post("/sign-up",signUp)
authRouter.post("/log-in",Login)
authRouter.get("/log-out",logOut)

export default authRouter