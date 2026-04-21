import * as UserController from "../controllers/users.controller.js";
import { checkAuth } from "../middleware/index.js";
import { Router } from "express";

const router = Router();

router.post('/register', UserController.registerUser)
router.post('/login', UserController.loginuser)

export default router