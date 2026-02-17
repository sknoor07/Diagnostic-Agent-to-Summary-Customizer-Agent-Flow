"use client";

import { useState } from "react";
import PromptSection from "./PromptSection";
import DataSection from "./DataSection";
import ResultSection from "./ResultSection";
import { toast } from "react-hot-toast";

export default function AdminDashboard() {
    const [prompt, setPrompt] = useState("");
    const [data, setData] = useState<any>(null);
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const handleSavePrompt = () => {
        localStorage.setItem("diagnosticPrompt", prompt);
        toast.success("Prompt saved successfully!");
    };

    const handleCompute = async () => {
        if (!data) {
            toast.error("Please upload or paste data first.");
            return;
        }

        setLoading(true);

        // 🔥 Mock compute for now
        setTimeout(() => {
            const mock = {
                sqiScore: 91,
                status: "Excellent",
                processedAt: new Date().toISOString(),
            };

            setResult(mock);
            toast.success("SQI Computed Successfully!");
            setLoading(false);
        }, 1500);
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
