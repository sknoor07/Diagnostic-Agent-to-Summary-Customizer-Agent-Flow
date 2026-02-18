import type { Request, Response } from "express";
import { pool } from "../config/db.ts";
import { computeSQI } from "../service/sqi.service.ts";



export const savePrompt = async (req: Request, res: Response) => {
    const { prompt_text } = req.body;

    if (!prompt_text) {
        return res.status(400).json({ message: "Prompt text is required" });
    }

    const result = await pool.query(
        `INSERT INTO diagnostic_prompts (prompt_text)
         VALUES ($1) RETURNING *`,
        [prompt_text]
    );

    res.json(result.rows[0]);
};


export const uploadAttempt = async (req: Request, res: Response) => {
    const { student_id, attempts } = req.body;

    await pool.query(
        `INSERT INTO student_attempts (student_id, raw_data)
         VALUES ($1, $2)`,
        [student_id, req.body]
    );

    res.json({ message: "Uploaded successfully" });
};



export const computeSQIController = async (req: Request, res: Response) => {
    try {
        const { student_id } = req.params;

        const attemptResult = await pool.query(
            `SELECT raw_data FROM student_attempts
             WHERE student_id = $1
             ORDER BY uploaded_at DESC
             LIMIT 1`,
            [student_id]
        );

        if (!attemptResult.rows.length) {
            return res.status(404).json({ message: "No attempt found" });
        }

        const promptResult = await pool.query(
            `SELECT version FROM diagnostic_prompts
             ORDER BY created_at DESC
             LIMIT 1`
        );

        const promptVersion = promptResult.rows[0]?.version || "v1";

        const resultJSON = computeSQI(
            attemptResult.rows[0].raw_data,
            promptVersion
        );

        await pool.query(
            `INSERT INTO sqi_results (student_id, overall_sqi, result_json)
             VALUES ($1, $2, $3)`,
            [student_id, resultJSON.overall_sqi, resultJSON]
        );

        res.json(resultJSON);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error computing SQI" });
    }
};

export const downloadSQIResult = async (req: Request, res: Response) => {
    const { student_id } = req.params;

    const result = await pool.query(
        `SELECT result_json FROM sqi_results
         WHERE student_id = $1
         ORDER BY computed_at DESC
         LIMIT 1`,
        [student_id]
    );

    if (!result.rows.length) {
        return res.status(404).json({ message: "No SQI result found" });
    }

    res.setHeader(
        "Content-Disposition",
        `attachment; filename=summary_customizer_input.json`
    );
    res.setHeader("Content-Type", "application/json");

    res.send(result.rows[0].result_json);
};
