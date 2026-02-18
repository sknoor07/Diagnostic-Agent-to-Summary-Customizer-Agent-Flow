import express from "express";
import { authenticate, authorize } from "../middleware/auth.middleware.ts";
import { computeSQIController, downloadSQIResult, savePrompt, uploadAttempt } from "../controllers/admin.controller.ts";

const router = express.Router();

// Admin-only SQI compute endpoint
router.post("/prompts", savePrompt);
router.post("/upload-attempt", uploadAttempt);
router.post("/compute-sqi/:student_id", computeSQIController);
router.get("/download-sqi/:student_id", downloadSQIResult);


export default router;
