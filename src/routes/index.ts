import { Router } from "express";
import router from "./auth.routes";
import productsRoutes from "./products.routes";
import usersRouter from "./user.routes";

const rootRouter = Router();

rootRouter.use("/auth", router)
rootRouter.use("/products", productsRoutes)
rootRouter.use("/users", usersRouter)

export default rootRouter;