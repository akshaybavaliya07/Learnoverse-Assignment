import express from "express"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.json("app is running...");
});

app.listen(PORT, () => {
    console.log(`Server is runnig on Port ${PORT}`);
});