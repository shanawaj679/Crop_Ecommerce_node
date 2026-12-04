import Register_Controller from "../../controller/register/register_controller";
import express from "express"

const router = express.Router();

router.post("/register",Register_Controller);

export default router