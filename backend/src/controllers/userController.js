import User from "../models/User.js";

export const authUser = async (req, res) => {
  try {
    const user = req.user; //get from middleware
    return res
      .status(200)
      .json({ message: "User authenticated successfully", user });
  } catch (error) {
    console.error("Error in authUser controller:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const searchUserByUsername = async (req, res) => {
  try {
    const { username } = req.query;

    if (!username || username.trim() === "") {
      return res
        .status(400)
        .json({ message: "You need to provide username in query" });
    }

    const user = await User.findOne({ username }).select(
      "_id displayName username avatarUrl",
    );

    return res.status(200).json({ message: "Found User: ", user });
  } catch (error) {
    console.error("Error in searching user by username: ", error);
    return res.status(500).json({ message: "Server Error" });
  }
};
