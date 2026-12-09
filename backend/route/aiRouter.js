import express from "express";
import { askGemini } from "../controllers/aiController.js";   
import aiRateLimiter from "../middleware/aiRateLimiter.js";

const router = express.Router();

console.log("AI ROUTER LOADED");

router.post("/ask",aiRateLimiter,askGemini);

export default router;