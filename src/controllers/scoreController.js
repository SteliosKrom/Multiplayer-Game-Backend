import Score from "../models/score.js"

async function submitScore(req, res)
{
    const data = req.body;
    const userId = req.user.userId;

    const score = data.score;
    const wavesCompleted = data.wavesCompleted;

    if ((typeof score !== "number" || typeof wavesCompleted !== "number") || (score < 0 || wavesCompleted < 0))
    {
        res.status(400).json({
            status: "ERROR",
            message: "Score and wavesCompleted must be non-negative numbers!"
        });
        return;
    }

    try
    {
        const doc = new Score({ userId, score, wavesCompleted });

        await doc.save();

        res.status(201).json({
            status: "SUCCESS",
            message: "Score document created successfully!"
        });
    }
    catch (error)
    {
        res.status(500).json({
            status: "ERROR",
            message: "Failed to create the score document!"
        });
    }
}

export { submitScore };