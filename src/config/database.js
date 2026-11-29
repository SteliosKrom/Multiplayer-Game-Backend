import mongoose from "mongoose";

async function connectMongoDB()
{
    try
    {
        mongoose.connect('mongodb://127.0.0.1:27017/MultiplayerGameDB')
        mongoose.connection.readyState
        console.log("Connected successfully to MongoDB!");
    }
    catch (error)
    {
        console.error("Failed to connect: ", error);
    }
}

export default connectMongoDB;