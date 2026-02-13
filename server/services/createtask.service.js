import { AppError } from "../utils/AppError.js";
import taskModel from "../models/taskModel.js";
export const createTaskService = async (title,userId) => {
  const existingTask = await taskModel.findOne({ title }).select("name");

  if (existingTask) {
    throw new AppError("task already exsist", 409);
  }
 const task= await taskModel.create(
    {
     title,
     userId
    },
  );

  return task;
};
