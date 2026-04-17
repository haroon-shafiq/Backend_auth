import express from "express";
import studentRouter from "./routes/user.route.js";
import cors from 'cors'

const app = express();

app.use(cors())
app.use(express.json());
app.use('/users', studentRouter)


export default app;
