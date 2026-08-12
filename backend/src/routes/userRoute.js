import express from "express";
import { authUser } from "../controllers/userController.js";

const router = express.Router();

router.get("/me", authUser);

export default router;
