import express from "express";
import {
  login,
  register,
  getUsers
} from "../controllers/authController.js";

import { authMiddleware } from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/users", authMiddleware, getUsers);

export default router;