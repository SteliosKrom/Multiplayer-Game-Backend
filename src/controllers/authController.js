import User from "../models/user.js";
import bcrypt from "bcrypt";

async function registerUser(req, res)
{
    const data = req.body;
    const username = data.username;
    const password = data.password;
    const saltRounds = 12;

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

    try 
    {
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
            message: "Registration is not processed!"
        });
        console.error(error.message)
    }
};

export { registerUser };