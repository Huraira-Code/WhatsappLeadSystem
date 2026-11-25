import cors from "cors";
import dotenv from "dotenv";
import express from "express";

import connectDB from "./config/database.js";

import contactRoute from "./routes/contactRoutes.js";
import simRoute from "./routes/simRoutes.js";
import userRoute from "./routes/userRoutes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: true,
    credentials: true
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "🚀 POS + CRM Server Running"
    });
});

app.use("/api/sim", simRoute);
app.use("/api/contact", contactRoute);
app.use("/api/user", userRoute);


// Connect DB
await connectDB();

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://192.168.0.39:${PORT}`);
});

export default app;