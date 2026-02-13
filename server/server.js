import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js"
import cookieParser from "cookie-parser";
import "./config/db.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();
console.log(process.env.PORT);

try {
  //parsing request
  app.use(express.json());
  app.use(cookieParser());
  app.use(
    cors({
      origin: ["http://localhost:5173"],
      credentials: true,
    }),
  );
  app.use("/api/v1/auth", authRoutes);
  app.use("/api/v1/tasks",taskRoutes)
  app.use((error, req, res, next) => {
    console.log(error.message);
    
    res.status(error.status || 500).json({
      success:false,
      message: error.message || "Internal server Error",
      error
    });
  });

  app.listen(process.env.PORT, () => {
    console.log(`server is listening on ${process.env.PORT}`);
  });
} catch (error) {
  console.log("Error while connecting to DB: ", error);
}
