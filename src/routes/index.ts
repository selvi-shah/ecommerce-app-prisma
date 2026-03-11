import { Router } from "express";
import router from "./auth.routes";

const rootRouter = Router();

rootRouter.use("/auth", router)

export default rootRouter;