import express from "express";
import UserController from "../controller/user.controller.js";

const userRouter = express.Router();

userRouter.post("/default", UserController.createDefault);
userRouter.post("/register", UserController.register);
userRouter.post("/login", UserController.login);
userRouter.get("/", UserController.findAll);  

export default userRouter;
