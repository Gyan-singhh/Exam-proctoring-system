import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { v2 as cloudinary } from "cloudinary";
import cors from "cors";
import userRoute from "./routes/user.routes.js";
import examRoute from "./routes/exam.routes.js";
import questionRoutes from "./routes/question.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import examSessionRoutes from "./routes/examSession.routes.js";
import violationsRoutes from "./routes/violations.route.js";
import adminRoutes from "./routes/admin.routes.js";
import cookieParser from "cookie-parser";
const app = express();

app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true,
  }),
);

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_CLOUD_API_KEY,
  api_secret: process.env.CLOUDINARY_CLOUD_API_SECRET,
});

export { cloudinary };

app.use("/api/exams", examRoute);
app.use("/api/users", userRoute);
app.use("/api/questions", questionRoutes);
app.use("/api/exam-session", examSessionRoutes);
app.use("/api/violations", violationsRoutes);
app.use("/api/admin", adminRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use(errorMiddleware);

export default app;
