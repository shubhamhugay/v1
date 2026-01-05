import express from "express";
import {
  sendMessage,
  getConversation,
  getInboxUsers,
} from "../controllers/message.controller.js";

import { isAuthenticated } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Send message (customer or vendor)
router.post("/", isAuthenticated, sendMessage);

// Get conversation with a specific user
router.get("/conversation/:userId", isAuthenticated, getConversation);

// Get inbox users (chat list)
router.get("/inbox", isAuthenticated, getInboxUsers);

export default router;
