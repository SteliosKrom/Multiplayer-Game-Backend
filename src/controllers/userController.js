import User from "../models/user.js";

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

export { handleProfile };
