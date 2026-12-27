import mongoose, { Schema } from "mongoose";

const scoreSchema = new mongoose.Schema({
    userId: {
        type: Schema.Types.ObjectId,
        required: true, 
        ref: "User"
    },
    score: {
        type: Number,
        required: true,
    },
    wavesCompleted: {
        type: Number,
        required: true,
    }
})

const Score = mongoose.model("Score", scoreSchema);

export default Score;
    