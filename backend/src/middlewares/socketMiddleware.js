import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const socketAuthMiddleware = async (socket, next) => {
  try {
    const token = socket.handshake.auth?.token;
    if (!token) {
      return next(new Error("Unauthorized - token is unvalid"));
    }

    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    if (!decoded) {
      return next(new Error("Unauthorized - token is undefined"));
    }

    const user = await User.findById(decoded.userId).select("-hashPassword");

    if (!user) {
      return next(new Error("User not exist"));
    }

    socket.user = user;

    next();
  } catch (error) {
    console.error("Error in verify JWT - socketMiddleware", error);
    next(new Error("Unauthorized"));
  }
};
