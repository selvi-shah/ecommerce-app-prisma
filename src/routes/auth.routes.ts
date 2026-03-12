import { Router } from "express";
import { signup } from "../controllers/auth.controller";
import { login, me } from "../controllers/auth.controller";
import { errorHandler } from "../error-handler";
import authMiddleware from "../middlewares/auth";

const router = Router();

router.post("/signup", errorHandler(signup))
router.post("/login", errorHandler(login))
router.get("/me", [authMiddleware], errorHandler(me))

export default router;