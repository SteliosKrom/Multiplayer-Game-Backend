import express from 'express';
import healthRoutes from './routes/healthRoutes.js';
import connectMongoDB from './config/database.js'

const app = express();
const PORT = 3000;

app.use("/api/health", healthRoutes);

app.get("/", function(req, res){
    res.send("Multiplayer Game Server is running!");
});

async function startServer()
{
    try 
    {
        await connectMongoDB();
        app.listen(PORT, function() {
        console.log(`Server is running on port ${PORT}`);
        });
    }
    catch (error)
    {
        console.error("Failed to start server:", error.message);
    }
}

startServer();