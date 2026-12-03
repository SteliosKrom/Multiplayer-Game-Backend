import jwt from "jsonwebtoken";
import User from "../models/user.js";
import "dotenv/config";

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret)
{
    throw new Error("JWT_SECRET is missing!");
}

function authMiddleware(req, res, next)
{
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer "))
    {
        res.status(401).json({
            status: "ERROR",
            message: "Authorization header is missing!"
        });
        return;
    }

    const tokenParts = authHeader.split(" ");
    const token = tokenParts[1];

    try 
    {
        const decodedToken = jwt.verify(token, jwtSecret);
        req.user = decodedToken;
        next();
    }
    catch (error)
    {
        res.status(401).json({
            status: "ERROR",
            message: "Invalid or expired token!"
        });
        console.error("Token verification failed:", error.message);
    }
}

async function handleProfile(req, res)
{
    try
    {
        const foundUser = await User.findById(req.user.userId);

        if (!foundUser)
        {
            res.status(404).json({
                status: "ERROR",
                message: "User not found!"
            });
            return;
        }

        res.status(200).json({
            status: "OK",
            message: "Authentication is successful!",
            user: {
                id: foundUser.id,
                username: foundUser.username
            }
        });
    }
    catch(error)
    {
        res.status(500).json({
            status: "ERROR",
            message: "Internal server error!"
        });
        console.error("Error fetching user profile:", error.message);
    }
}

export { authMiddleware };
export { handleProfile };