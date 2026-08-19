import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./libs/db.js";
import authRoute from "./routes/authRoute.js";
import userRoute from "./routes/userRoute.js";
import messageRoute from "./routes/messageRoute.js";
import friendRoute from "./routes/friendRoute.js";
import conversationRoute from "./routes/conversationRoute.js";
import cookieParser from "cookie-parser";
import { protectedRoute } from "./middlewares/authMiddleware.js";
import swaggerUI from "swagger-ui-express";
import fs from "fs";
import { app, server } from "./socket/index.js";

dotenv.config();

// const app = express();
const PORT = process.env.PORT || 5001;

//middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));

// //swagger-ui
// const swaggerDocument = JSON.parse(
//   fs.readFileSync("./src/swagger.json", "utf-8"),
// );
// app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerDocument));

// public routes
app.use("/api/auth", authRoute);

// private routes
app.use(protectedRoute);
app.use("/api/user", userRoute);
app.use("/api/friend", friendRoute);
app.use("/api/message", messageRoute);
app.use("/api/conversation", conversationRoute);

connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
