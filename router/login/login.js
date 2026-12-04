import express from "express";
import rateLimit from "express-rate-limit";
import login_controller from "../../controller/login/login.js";

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 10, // max 10 login attempts per window per IP
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Too many login attempts, please try again after 15 minutes" },
});

router.post("/login", loginLimiter, login_controller);

export default router;
