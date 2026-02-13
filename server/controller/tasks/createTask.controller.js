import { createTaskService } from "../../services/createtask.service.js";

export const createTaskController = async (req, res, next) => {
  try {
    const { title } = req.body;
    if (!title) {
      return res.status(400).json({
        message: "Enter valid task title",
      });
    }
    const userId = req.user.id;
    const result = await createTaskService(title, userId);

    return res.status(201).json({
      success: true,
      message: "Task added successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
