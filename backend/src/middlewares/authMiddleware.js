import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const protectedRoute = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Access token is undefined!" });
    }

    // verify token
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, async (err, decoded) => {
      if (err) {
        console.error("Error in protectedRoute middleware:", err);
        return res.status(403).json({ message: "Invalid access token!" });
      }

      // find user
      const user = await User.findById(decoded.userId).select("-hashPassword");

      if (!user) {
        return res.status(404).json({ message: "User not found!" });
      }

      // return user to req
      req.user = user;
      next();
    });
  } catch (error) {
    console.error("Error in protectedRoute middleware:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
