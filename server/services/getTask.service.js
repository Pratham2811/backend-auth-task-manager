
import taskModel from "../models/taskModel.js";
import { AppError } from "../utils/AppError.js";
import { mapMongoId } from "../utils/mapMongoId.js";

export const getTaskService = async (userId) => {
  const taskList = await taskModel.find({userId }).lean();

  
  if (!taskList) {
    throw new AppError("Tasks Not Found", 404);
  }
  
  // const taskList= mapMongoId(tasks)
  return taskList ;
};
