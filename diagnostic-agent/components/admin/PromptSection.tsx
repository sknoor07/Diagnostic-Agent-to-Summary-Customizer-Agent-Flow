interface Props {
    prompt: string;
    setPrompt: (val: string) => void;
    onSave: () => void;
}

export default function PromptSection({ prompt, setPrompt, onSave }: Props) {
    return (
        <div className="bg-zinc-900 p-6 rounded-2xl shadow-lg space-y-4">
            <h2 className="text-xl font-semibold">
                Diagnostic Agent Prompt
            </h2>

            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full h-40 p-4 rounded-xl bg-zinc-800 focus:ring-2 focus:ring-indigo-500 resize-none"
                placeholder="Paste your Diagnostic Agent Prompt here..."
            />

            <button
                onClick={onSave}
                className="bg-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
                Save Prompt
            </button>
        </div>
    );
}
