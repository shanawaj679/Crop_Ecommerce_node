import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://soil2sell.netlify.app"
    ],
    credentials: true
}));

app.post("/api/register", async (req, res) => {
    try {
        const {name,email,password,confirmpassword,role} = req.body || {};

        if (!name || !email || !password || !confirmpassword || !role) {
            return res.status(400).json({
                message: "Please fill all the information",
                 received: {
            name: Boolean(name),
            email: Boolean(email),
            password: Boolean(password),
            confirmpassword: Boolean(confirmpassword),
            role: Boolean(role)
        }
            });
        }

        return res.status(200).json({
            message: "Data received successfully",
            data: { name, email, role }
        });

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend running on port ${PORT}`);
});
