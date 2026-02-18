"use client";

import { useState } from "react";
import PromptSection from "./PromptSection";
import DataSection from "./DataSection";
import ResultSection from "./ResultSection";
import { toast } from "react-hot-toast";
import api from "@/lib/axios";

export default function AdminDashboard() {
    const [prompt, setPrompt] = useState("");
    const [data, setData] = useState<any>(null);
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const handleSavePrompt = async () => {
        try {
            await api.post("/admin/prompts", {
                prompt_text: prompt,
            });

            toast.success("Prompt saved successfully!");
        } catch (err: any) {
            toast.error(err.response?.data?.message || "Failed to save prompt");
        }
    };

    const handleCompute = async () => {
        if (!data) {
            toast.error("Please upload or paste data first.");
            return;
        }
        if (!data.student_id) {
            toast.error("student_id missing in uploaded JSON.");
            return;
        }
        setLoading(true);


        setLoading(true);

        try {
            await api.post("/admin/upload-attempt", data);

            const { data: resultData } = await api.post(
                `/admin/compute-sqi/${data.student_id}`
            );

            setResult(resultData);

            toast.success("SQI Computed Successfully!");
        } catch (err: any) {
            toast.error(
                err.response?.data?.message || "Computation failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>

            <PromptSection
                prompt={prompt}
                setPrompt={setPrompt}
                onSave={handleSavePrompt}
            />

            <DataSection
                onDataReady={setData}
                onCompute={handleCompute}
                loading={loading}
            />

            <ResultSection result={result} />
        </div>
    );
}
