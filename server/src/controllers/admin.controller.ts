import type { Request, Response } from "express";

export const computeSQI = async (req: Request, res: Response) => {
    try {
        const { student_id, attempts } = req.body;

        if (!student_id || !attempts) {
            return res.status(400).json({
                message: "Invalid input format"
            });
        }

        // 🔥 For now return mock response
        return res.json({
            student_id,
            overall_sqi: 0,
            topic_scores: [],
            concept_scores: [],
            ranked_concepts_for_summary: [],
            metadata: {
                diagnostic_prompt_version: "v1",
                computed_at: new Date().toISOString(),
                engine: "sqi-v0.1"
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "SQI computation failed"
        });
    }
};
