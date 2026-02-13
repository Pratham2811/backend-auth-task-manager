import express from "express";
import checkAuth from "../middlewares/authMiddleware.js";
import { createTaskController } from "../controller/tasks/createTask.controller.js";
import { getUserController } from "../controller/auth/getUser.controller.js";
import { getTaskController } from "../controller/tasks/getTask.controller.js";
import { deleteTaskController } from "../controller/tasks/deleteTask.controller.js";




const router = express.Router();
router.get("/",checkAuth,getTaskController );
router.post("/create",checkAuth,createTaskController );
router.delete("/:id",checkAuth,deleteTaskController );
// router.get("/:id",);
// router.patch("/:id",)

export default router;
