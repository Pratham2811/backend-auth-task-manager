import { getTaskService } from "../../services/getTask.service.js";

export const getTaskController = async (req, res) => {
  try {
    const userId = req.user.id;

    const tasks = await getTaskService(userId);
    return res.status(200).json({
      success: true,
      tasks,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      status: "error",
      message: error.message || "Internal Server Error",
    });
  }
};
