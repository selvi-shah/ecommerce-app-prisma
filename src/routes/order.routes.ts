import { Router } from "express";
import { errorHandler } from "../error-handler";
import authMiddleware from "../middlewares/auth"
import { cancelOrder, createOrder, listOrders, getOrderById } from "../controllers/orders.controller";

const orderRoutes:Router = Router();

orderRoutes.post("/", [authMiddleware], errorHandler(createOrder))

orderRoutes.get("/", [authMiddleware], errorHandler(listOrders))

orderRoutes.put("/:id/cancel", [authMiddleware], errorHandler(cancelOrder))

orderRoutes.get("/:id", [authMiddleware], errorHandler(getOrderById))

export default orderRoutes;