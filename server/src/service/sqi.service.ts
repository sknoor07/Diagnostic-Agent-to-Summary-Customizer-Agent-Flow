type Attempt = {
    topic: string;
    concept: string;
    importance: "A" | "B" | "C";
    difficulty: "E" | "M" | "H";
    type: "Practical" | "Theory";
    case_based: boolean;
    correct: boolean;
    marks: number;
    neg_marks: number;
    expected_time_sec: number;
    time_spent_sec: number;
    marked_review: boolean;
    revisits: number;
};

const importanceWeights = { A: 1.0, B: 0.7, C: 0.5 };
const difficultyWeights = { E: 0.6, M: 1.0, H: 1.4 };
const typeWeights = { Practical: 1.1, Theory: 1.0 };

export function computeSQI(studentData: any, promptVersion: string) {
    const attempts: Attempt[] = studentData.attempts;

    const conceptMap: any = {};
    const topicMap: any = {};

    attempts.forEach((q) => {
        const base = q.correct ? q.marks : -q.neg_marks;

        let weighted =
            base *
            importanceWeights[q.importance] *
            difficultyWeights[q.difficulty] *
            typeWeights[q.type];

        const maxWeighted =
            q.marks *
            importanceWeights[q.importance] *
            difficultyWeights[q.difficulty] *
            typeWeights[q.type];

        // Behavior Adjustments
        const timeRatio = q.time_spent_sec / q.expected_time_sec;

        if (timeRatio > 2) {
            weighted *= 0.8;
        } else if (timeRatio > 1.5) {
            weighted *= 0.9;
        }

        if (q.marked_review && !q.correct) {
            weighted *= 0.9;
        }

        if (q.revisits > 0 && q.correct) {
            weighted *= 1.05;
        }

        const key = `${q.topic}__${q.concept}`;

        if (!conceptMap[key]) {
            conceptMap[key] = {
                topic: q.topic,
                concept: q.concept,
                totalScore: 0,
                maxScore: 0,
                wrong: false,
                importance: q.importance,
                avgTimeRatio: 0,
                count: 0,
                reasons: [],
            };
        }

        conceptMap[key].totalScore += weighted;
        conceptMap[key].maxScore += maxWeighted;
        conceptMap[key].count += 1;
        conceptMap[key].avgTimeRatio += timeRatio;

        if (!q.correct) conceptMap[key].wrong = true;
    });

    const conceptScores: any[] = [];

    Object.values(conceptMap).forEach((c: any) => {
        const raw_pct = Math.min(
            100,
            Math.max(0, (c.totalScore / c.maxScore) * 100)
        );


        const sqi = Number(raw_pct.toFixed(2));

        const avgTimeRatio = c.avgTimeRatio / c.count;

        conceptScores.push({
            topic: c.topic,
            concept: c.concept,
            sqi,
            avgTimeRatio,
            wrong: c.wrong,
            importance: c.importance,
        });

        if (!topicMap[c.topic]) topicMap[c.topic] = [];
        topicMap[c.topic].push(sqi);
    });

    const topicScores = Object.keys(topicMap).map((topic) => {
        const avg =
            topicMap[topic].reduce((a: number, b: number) => a + b, 0) /
            topicMap[topic].length;

        return {
            topic,
            sqi: Number(avg.toFixed(2)),
        };
    });

    const overall =
        conceptScores.reduce((a, b) => a + b.sqi, 0) /
        conceptScores.length;

    // Summary Weight Formula

    const rankedConcepts = conceptScores
        .map((c) => {
            const importanceWeight = importanceWeights[c.importance];

            const wrongBinary = c.wrong ? 1 : 0;

            let timeFactor = 1;
            if (c.avgTimeRatio > 2) timeFactor = 0.4;
            else if (c.avgTimeRatio > 1.5) timeFactor = 0.7;

            const diagnosticQuality = 1 - c.sqi / 100;

            const weight =
                0.4 * wrongBinary +
                0.25 * importanceWeight +
                0.2 * timeFactor +
                0.15 * diagnosticQuality;

            const reasons: string[] = [];

            if (wrongBinary) reasons.push("Wrong earlier");
            if (c.importance === "A") reasons.push("High importance (A)");
            if (diagnosticQuality > 0.4)
                reasons.push("Low diagnostic score");
            if (timeFactor < 0.7)
                reasons.push("Very slow solving");

            return {
                topic: c.topic,
                concept: c.concept,
                sqi: c.sqi,
                weight: Number(Math.min(weight, 1).toFixed(2)),
                reasons,
            };
        })
        .sort((a, b) => b.weight - a.weight);

    return {
        student_id: studentData.student_id,
        overall_sqi: Number(overall.toFixed(2)),
        topic_scores: topicScores,
        concept_scores: conceptScores.map((c) => ({
            topic: c.topic,
            concept: c.concept,
            sqi: c.sqi,
        })),
        ranked_concepts_for_summary: rankedConcepts,
        metadata: {
            diagnostic_prompt_version: promptVersion,
            computed_at: new Date().toISOString(),
            engine: "sqi-v0.2",
        },
    };
}

