import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import User from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";
dotenv.config();
export const registerUserService = async (username, email, password,role="user") => {
  const existingUser = await User.findOne({ email }).select("name");

  if (existingUser) {
    throw new AppError("User already registered", 409);
  }


  const userId = new mongoose.Types.ObjectId();
  const rootDirId = new mongoose.Types.ObjectId();
  const SALT_ROUNDS = 14;
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  await User.create([
    {
      _id: userId,
      name: username,
      email,
      password: hashedPassword,
      role
    },
  ]);

  return { userId, rootDirId };
};
