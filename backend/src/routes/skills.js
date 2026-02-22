import express from "express";
import * as skillController from "../controllers/skillController.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

// More specific routes FIRST
router.get("/categories/all", skillController.getAllCategories);

// General routes AFTER
router.post("/", authenticateToken, skillController.addSkill);
router.delete("/:id", authenticateToken, skillController.deleteSkill);
router.get("/user/:userId", skillController.getUserSkills);

export default router;
