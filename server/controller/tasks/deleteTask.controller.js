import { deleteTaskService } from "../../services/deleteTask.service.js";

export const deleteTaskController = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "Task could not deleted",
      });
    }
    const userId = req.user.id;
    const result = await deleteTaskService(id, userId);

    return res.status(201).json({
      success: true,
      message: "Task deleted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
