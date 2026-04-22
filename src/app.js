import express from "express";
import studentRouter from "./routes/user.route.js";
import cors from 'cors'
import cookieParser from "cookie-parser";
import { checkAuth } from "./middleware/auth.js";
import { registerValidator } from "./validators/auth.validator.js";
import { env } from "./config/env.js";

const app = express();


app.use(cors({
    origin: env.BASE_URL,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.get('/', checkAuth, (req, res) => {
    res.send("Hello World");
})
app.use('/users', studentRouter)





export default app;
