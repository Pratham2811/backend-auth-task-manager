import { AppError } from "../utils/AppError.js";
import taskModel from "../models/taskModel.js";
export const deleteTaskService = async (id, userId) => {
  const task = await taskModel.findOne({ _id: id });

  if (task.userId.toString() !== userId) {
    throw new AppError("unauthorized", 500);
  }
  const deletedTask = await taskModel.deleteOne({ _id: id });
  if (!deletedTask) {
    throw new AppError("cannot deleted task", 400);
  }
  return deletedTask;
};
