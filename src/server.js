import express from 'express';
import connectMongoDB from './config/database.js';
import healthRoutes from './routes/healthRoutes.js';
import authRoutes from './routes/authRoutes.js';
import scoreRouter from './routes/scoreRoutes.js';

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/scores", scoreRouter);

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