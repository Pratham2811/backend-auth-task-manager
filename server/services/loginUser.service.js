
import bcrypt from "bcrypt";
import User from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";
export const loginUserService = async (email, password) => {
  const user = await User.findOne({ email: email }).lean()
 
  
  if (!user) {
    throw new AppError("User Not Found", 404);
  }
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new AppError("Invalid credentials", 401);
  }

 
  delete user.password;
  return user;
  
};
