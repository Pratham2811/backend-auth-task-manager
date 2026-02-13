import express from "express";
import { registerUserController } from "../controller/auth/registerUser.Controller.js";
import { loginUserController } from "../controller/auth/loginUser.controller.js";
import { logoutUserController } from "../controller/auth/logoutUser.Controller.js";
import { getUserController } from "../controller/auth/getUser.controller.js";
import checkAuth from "../middlewares/authMiddleware.js";



const router = express.Router();
router.post("/register", registerUserController);
router.post("/login", loginUserController);
router.post("/logout",checkAuth, logoutUserController);
router.get("/me", checkAuth, getUserController);

export default router;
