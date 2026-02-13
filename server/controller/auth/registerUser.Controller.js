import { registerUserService } from "../../services/registerUser.service.js";

export const registerUserController = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "User not created. Error: Missing data.",
      });
    }

    const result = await registerUserService(name, email, password, role);

    return res.status(201).json({
      status: "success",
      message: "User registered successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
