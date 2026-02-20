import express from "express";
import { login, register } from "../controllers/userController.js";
import { verifyToken } from "../middlewares/verifyToken.js";


const userRoute = express.Router();

userRoute.post("/register", register);
userRoute.get("/verify/:token", verifyToken);
userRoute.post("/login", login);


export default userRoute;       