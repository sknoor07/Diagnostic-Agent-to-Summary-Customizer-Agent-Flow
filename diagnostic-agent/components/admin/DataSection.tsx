"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import LoadingSpinner from "./LoadingSpinner";
import { toast } from "react-hot-toast";

interface Props {
    onDataReady: (data: any) => void;
    onCompute: () => void;
    loading: boolean;
}

export default function DataSection({
    onDataReady,
    onCompute,
    loading,
}: Props) {
    const [jsonText, setJsonText] = useState("");
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleFile = async (file: File) => {
        const text = await file.text();

        try {
            const parsed = file.name.endsWith(".json")
                ? JSON.parse(text)
                : text;

            onDataReady(parsed);
            toast.success("File loaded successfully!");
        } catch {
            toast.error("Invalid file format.");
        }
    };

    return (
        <div className="bg-zinc-900 p-6 rounded-2xl shadow-lg space-y-4">
            <h2 className="text-xl font-semibold">
                Upload Data (CSV / JSON) or Paste JSON
            </h2>

            {/* Drag & Drop Area */}
            <div
                onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    if (e.dataTransfer.files[0]) {
                        handleFile(e.dataTransfer.files[0]);
                    }
                }}
                className={`border-2 border-dashed p-8 rounded-xl text-center transition cursor-pointer
                ${dragActive
                        ? "border-indigo-500 bg-zinc-800"
                        : "border-zinc-700"
                    }`}
                onClick={() => fileInputRef.current?.click()}
            >
                <div className="flex flex-col items-center gap-2 text-gray-400">
                    <Upload size={28} />
                    <p>Drag & Drop File Here or Click to Upload</p>
                </div>
            </div>

            {/* Hidden File Input */}
            <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.json"
                onChange={(e) =>
                    e.target.files && handleFile(e.target.files[0])
                }
                className="hidden"
            />

            <div className="text-center text-gray-400">OR</div>

            <textarea
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                placeholder="Paste JSON here..."
                className="w-full h-40 p-4 rounded-xl bg-zinc-800 focus:ring-2 focus:ring-indigo-500 resize-none"
            />

            {/* Compute Button - Same Style as Save Prompt */}
            <button
                onClick={() => {
                    if (jsonText) {
                        try {
                            onDataReady(JSON.parse(jsonText));
                        } catch {
                            toast.error("Invalid JSON.");
                            return;
                        }
                    }
                    onCompute();
                }}
                disabled={loading}
                className="bg-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
                {loading && <LoadingSpinner />}
                {loading ? "Computing..." : "Compute SQI"}
            </button>
        </div>
    );
}
