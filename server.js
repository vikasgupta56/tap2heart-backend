import dotenv from "dotenv"

dotenv.config();
import express from 'express'

import connectDB from './config/db.js';
import authRoutes from "./routes/authRoute.js";
import onboardingRoutes from "./routes/onboardingRoutes.js";
import profileRoutes  from "./routes/profileRoutes.js";
import settingRoutes from "./routes/settingsRoutes.js";



//database
connectDB();



const app = express();


app.use(express.json())


app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/onboarding", onboardingRoutes);

app.use("/api/v1/", profileRoutes);

app.use("/api/v1", settingRoutes);




//port
const PORT = process.env.PORT || 8080;

// RUN Listen
app.listen(PORT, ()=> {
    console.log(`server running on port ${PORT}`)
})