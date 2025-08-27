import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";

import { connectDB } from "./config/mongodb.js";
import AuthRouter from "./routes/authRoutes.js"
import UserRouter from "./routes/userRoutes.js";

const app = express();
const port = process.env.port || 4000 ;
connectDB();

const AllowedOrigins = ['http://localhost:5173']
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin : AllowedOrigins , credentials : true}));

// API END POINTS
app.get('/' , (req , res) => res.send('API WORKING'));

app.use('/api/auth' , AuthRouter);
app.use('/api/user' , UserRouter);

app.listen(port , () => console.log(`server working on port : ${port}`));