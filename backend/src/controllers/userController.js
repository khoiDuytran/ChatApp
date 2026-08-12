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
