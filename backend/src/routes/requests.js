import express from "express";
import * as requestController from "../controllers/requestController.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.post("/send", authenticateToken, requestController.sendRequest);
router.put("/:id/accept", authenticateToken, requestController.acceptRequest);
router.put("/:id/reject", authenticateToken, requestController.rejectRequest);
router.get("/:id", authenticateToken, requestController.getRequest);
router.get("/sent/:userId", requestController.getSentRequests);
router.get("/received/:userId", requestController.getReceivedRequests);

export default router;
