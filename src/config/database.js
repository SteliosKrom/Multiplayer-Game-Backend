import mongoose from "mongoose";
import "dotenv/config";

const dbUser = process.env.DB_USER;
const dbPassword = process.env.DB_PASSWORD;

if (!dbUser || !dbPassword)
{
    throw new Error("DB_USER or DB_PASSWORD is missing!");
}

async function connectMongoDB()
{
    try
    {
        await mongoose.connect(`mongodb+srv://${dbUser}:${dbPassword}@wave-0.oin0moc.mongodb.net/Wave-Survival-Evolved`);
        console.log("Connected successfully to MongoDB!");
    }
    catch (error)
    {
        console.error("Failed to connect: ", error);
        throw error;
    }
}

export default connectMongoDB;