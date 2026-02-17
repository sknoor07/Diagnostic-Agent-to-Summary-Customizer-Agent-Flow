interface Props {
    result: any;
}

export default function ResultSection({ result }: Props) {
    if (!result) return null;

    const handleDownload = () => {
        const blob = new Blob(
            [JSON.stringify(result, null, 2)],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "sqi-result.json";
        a.click();
    };

    return (
        <div className="bg-zinc-900 p-6 rounded-2xl shadow-lg space-y-4">
            <h2 className="text-xl font-semibold">SQI Results</h2>

            <pre className="bg-zinc-800 p-4 rounded-xl text-sm overflow-x-auto">
                {JSON.stringify(result, null, 2)}
            </pre>

            <button
                onClick={handleDownload}
                className="bg-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
                Download JSON
            </button>
        </div>
    );
}
