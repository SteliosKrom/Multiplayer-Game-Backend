import express from "express";
import { submitScore } from "../controllers/scoreController.js"
import { authMiddleware } from "../middleware/authMiddleware.js"

const scoreRouter = express.Router();

scoreRouter.post("/", authMiddleware, submitScore);

export default scoreRouter;