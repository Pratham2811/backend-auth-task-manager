
import jwt from "jsonwebtoken";
import { mapMongoId } from "../utils/mapMongoId.js";
import User from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";

export default async function checkAuth(req, res, next) {
  try {
    const { token } = req.cookies;
    if (!token) {
      return next(new AppError("Unauthorized", 401));
    }

    const userInfo = jwt.verify(token, process.env.SECRET_KEY);
    // 3. DB lookup
    const userDoc = await User.findById({ _id: userInfo.userId }).lean();

    if (!userDoc) {
      return res.status(401).json({ error: "User not found" });
    }

    // 4. Normalize AFTER existence check
    req.user = mapMongoId(userDoc);

    next();
  } catch (err) {
    next(err); // delegate to global error handler
  }
}
