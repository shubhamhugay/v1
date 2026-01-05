import express from "express";
import {
  register,
  login,
  logout,
  getMe,
} from "../controllers/auth.controller.js";

const router = express.Router();

// Register (Customer / Vendor)
router.post("/register", register);

// Login
router.post("/login", login);

// Logout
router.post("/logout", logout);

router.get("/me", getMe);

export default router;
