import { Router } from "express";
import { errorHandler } from "../error-handler";
import authMiddleware from "../middlewares/auth";
import { addAddress, deleteAddress, listAddress } from "../controllers/users.controller";

const usersRouter: Router = Router();

usersRouter.post("/address", authMiddleware, errorHandler(addAddress))
usersRouter.delete("/address/:id", authMiddleware, errorHandler(deleteAddress))
usersRouter.get("/address", authMiddleware, errorHandler(listAddress))

export default usersRouter;