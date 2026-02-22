import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import {
  sendMessage,
  getMessages,
  markAsRead,
} from "../controllers/messageController.js";

const router = express.Router();

// Protect all routes with authentication
router.use(authenticateToken);

// Send a message
router.post("/send", sendMessage);

// Get messages for a connection request
router.get("/request/:requestId", getMessages);

// Mark message as read
router.put("/:messageId/read", markAsRead);

export default router;
