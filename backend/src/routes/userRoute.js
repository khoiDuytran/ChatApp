import express from "express";
import {
  authUser,
  searchUserByUsername,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/me", authUser);
router.get("/search", searchUserByUsername);

export default router;
