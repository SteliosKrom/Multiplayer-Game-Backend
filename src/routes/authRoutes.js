import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { handleProfile } from "../controllers/userController.js";
import { registerUser, loginUser } from "../controllers/authController.js";

const authRouter = express.Router();

authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);
authRouter.get("/profile", authMiddleware, handleProfile);

export default authRouter;