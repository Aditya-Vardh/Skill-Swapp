import express from "express";
import * as userController from "../controllers/userController.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/profile/:id", userController.getProfile);
router.get("/search", userController.searchBySkill);
router.get("/", userController.getAllUsers);
router.put("/profile/:id", authenticateToken, userController.updateProfile);

export default router;
