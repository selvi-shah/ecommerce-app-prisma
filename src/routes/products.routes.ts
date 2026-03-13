import { Router } from "express";
import { errorHandler } from "../error-handler";
import { createProduct } from "../controllers/products.controller";
import authMiddleware from "../middlewares/auth";
import adminMiddleware from "../middlewares/admin";
import { updateProduct } from "../controllers/products.controller";
import { deleteProduct, getProductById, listProducts } from "../controllers/products.controller";

const productsRoutes:Router = Router()

productsRoutes.post("/", authMiddleware, adminMiddleware, errorHandler(createProduct))

productsRoutes.put("/:id", authMiddleware, adminMiddleware, errorHandler(updateProduct))

productsRoutes.delete("/:id", authMiddleware, adminMiddleware, errorHandler(deleteProduct))

productsRoutes.get("/", authMiddleware, adminMiddleware, errorHandler(listProducts))

productsRoutes.get("/:id", authMiddleware, adminMiddleware, errorHandler(getProductById))


export default productsRoutes