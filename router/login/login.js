import express from "express"

import login_controller from "../../controller/login/login.js" 
import rate_limit from "express-rate-limit"

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit:10, // max 15 login attempts per window per IP
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Too many login attempts, please try again after 15 minutes" },
});

const router = express.Router();
router.post("/login",loginLimiter,login_controller);

export default router