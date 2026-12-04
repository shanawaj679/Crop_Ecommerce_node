import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser"

const app = express();

app.use(express.json());
app.use(cookieParser());
app.set("trust proxy", 1);

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://soil2sell.netlify.app"
    ],
    credentials: true
}));



import register from "../router/register/register_router.js"
import login from "../router/login/login.js"



app.use("/api",register)
app.use("/api",login)

const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend running on port ${PORT}`);
});
