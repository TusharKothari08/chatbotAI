import express from 'express'
import dotenv from 'dotenv'
import connectDB from './database/db.js';
dotenv.config();
const app=express();

app.use(express.json());

import userRoutes from "./routes/userRoutes.js";
app.use("/api/user",userRoutes);
app.listen(process.env.PORT,()=>{
    console.log(`server is working on ${process.env.PORT}`);
    connectDB();
})
