import * as UserController from "../controllers/users.controller.js";
import { checkAuth } from "../middleware/auth.js";
import { Router } from "express";
import { registerValidator } from "../validators/auth.validator.js";
import { validateRequest } from "../middleware/validate.js";
const router = Router();

router.post('/register', registerValidator, validateRequest, UserController.registerUser)
router.post('/login', UserController.loginuser)
router.post('/logout', UserController.logout)

export default router