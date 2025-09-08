import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import videoRoutes from "./routes/video.routes.js"

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// Database connection
connectDB();

app.use('/api/videos', videoRoutes);

app.listen(PORT, () => {
  console.log(`Server is runnig on Port ${PORT}`);
});
