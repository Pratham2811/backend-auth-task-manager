import dotenv from "dotenv";
import { loginUserService } from "../../services/loginUser.service.js";
import jwt from "jsonwebtoken";
dotenv.config();
export const loginUserController = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await loginUserService(email, password);

    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "user not found",
      });
    }

    const payload = {
      userId: user._id,
      role: user.role,
    };
    const token = jwt.sign(payload, process.env.SECRET_KEY, {
      expiresIn: "24h",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 60 * 60 * 24 * 1000,
    });
    return res.status(200).json({
      status: "success",
      user: user,
    });
  } catch (error) {
    console.log(error.statusCode, error.message);

    res.status(404).json({
      status: "error",
      message: error.message,
    });
  }
};
