import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";

const saltRounds = 12;
const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret)
{
    throw new Error("JWT_SECRET is missing!");
}

async function registerUser(req, res)
{
    const data = req.body;
    
    const username = data.username;
    const password = data.password;

    if (typeof username !== "string" || !username.trim())
    {
        res.status(400).json({
            status: "ERROR",
            message: "Username is required!"
        });
        return;
    }

    if (typeof password !== "string" || !password.trim() || password.length < 8)
    {
        res.status(400).json({
            status: "ERROR",
            message: "Password must be at least 8 characters long!"
        });
        return;
    }

    try 
    {
        const foundUser = await User.findOne({
            username: username
        });

        if (foundUser)
        {
            res.status(409).json({
                status: "ERROR",
                message: "Username already exists!" 
            });
            return;
        }

        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const doc = new User({ username: username, password: hashedPassword });
        await doc.save();

        res.status(201).json({
            status: "OK",
            message: "Registration is processed!"
        });
    }
    catch (error)
    {
        res.status(500).json({
            status: "ERROR",
            message: "Internal server error!"
        });
        console.error(error.message)
    }
};

async function loginUser(req, res)
{
    const data = req.body;

    const username = data.username;
    const password = data.password;

    if (typeof username !== "string" || !username.trim())
    {
        res.status(400).json({
            status: "ERROR",
            message: "Username is required!"
        });
        return;
    }

    if (typeof password !== "string" || !password.trim())
    {
        res.status(400).json({
            status: "ERROR",
            message: "Password is required!"
        });
        return;
    }

    try 
    {
        const foundUser = await User.findOne({
            username: username
        });

        if (!foundUser)
        {
            res.status(401).json({
                status: "ERROR",
                message: "Invalid username or password!" 
            });
            return;
        }

        const isPasswordValid = await bcrypt.compare(password, foundUser.password);

        if (!isPasswordValid)
        {
            res.status(401).json({
            status: "ERROR",
            message: "Invalid username or password!" 
            });
            return;
        }

        const token = jwt.sign({ userId: foundUser.id }, jwtSecret, { expiresIn: '1h' });

        res.status(200).json({
            status: "OK",
            message: "Login is successful!",
            token: token
        });
    }
    catch (error)
    {
        res.status(500).json({
            status: "ERROR",
            message: "Internal server error!"
        });
        console.error(error.message);
    }
}

export { registerUser };
export { loginUser };