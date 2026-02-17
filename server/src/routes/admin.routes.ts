import express from "express";
import { authenticate, authorize } from "../middleware/auth.middleware.ts";
import { computeSQI } from "../controllers/admin.controller.ts";

const router = express.Router();

// Admin-only SQI compute endpoint
router.post(
    "/compute-sqi",
    authenticate,
    authorize(["admin"]),
    computeSQI
);

export default router;
