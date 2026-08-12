import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../models/User.js";
import Session from "../models/Session.js";

const ACCESS_TOKEN_TTL = "15m";
const REFRESH_TOKEN_TTL = 7 * 24 * 60 * 60 * 1000; // 7 days

export const signUp = async (req, res) => {
  try {
    const { username, email, password, firstname, lastname } = req.body;

    if (!username || !email || !password || !firstname || !lastname) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // check username are already exist?
    const duplicate = await User.findOne({ username });
    if (duplicate) {
      return res.status(409).json({ message: "Username already exist" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create new user
    const newUser = await User.create({
      username,
      hashPassword: hashedPassword,
      email,
      displayName: `${firstname} ${lastname}`,
    });

    // return
    return res
      .status(201)
      .json({ message: "User created successfully", user: newUser });
  } catch (error) {
    console.error("Error in signUp controller:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const signIn = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username and password are required" });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    // check password input with hashed password in database
    const correctPassword = await bcrypt.compare(password, user.hashPassword);
    if (!correctPassword) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    // create access token and refresh token
    const accessToken = jwt.sign(
      { userId: user._id },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: ACCESS_TOKEN_TTL },
    );

    const refreshToken = crypto.randomBytes(64).toString("hex");

    // create new session to save refresh token in database
    await Session.create({
      userId: user._id,
      refreshToken,
      expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL),
    });

    // return refresh token in cookie and access token in response
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: REFRESH_TOKEN_TTL,
    });

    return res.status(200).json({ message: "Sign in successful", accessToken });
  } catch (error) {
    console.error("Error in signIn controller:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const signOut = async (req, res) => {
  try {
    // get refresh token from cookie
    const refreshToken = req.cookies?.refreshToken;

    if (refreshToken) {
      // delete session from database
      await Session.deleteOne({ refreshToken: refreshToken });

      // clear cookie
      res.clearCookie("refreshToken");
    }

    return res.status(204).send();
  } catch (error) {
    console.error("Error in signOut controller:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const refreshToken = async (req, res) => {
  try {
    // get token from cookies
    const token = req.cookies?.refreshToken;
    if (!token) {
      return res.status(401).json({ message: "Token is undefine..." });
    }

    // compare token to refreshToken in db
    const session = await Session.findOne({ refreshToken: token });
    if (!session) {
      return res.status(403).json({ message: "token is unvalid or runout..." });
    }

    // check expireAt
    if (session.expiresAt < new Date()) {
      return res.status(401).json({ message: "token is runout..." });
    }

    //create new accessToken
    const accessToken = jwt.sign(
      { userId: session.userId },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: ACCESS_TOKEN_TTL },
    );

    return res.status(200).json({ accessToken });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Error in refreshToken controller..." });
  }
};
