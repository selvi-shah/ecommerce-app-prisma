import express from "express";
import { PORT } from "./secrets";
import rootRouter from "./routes/index";
import { PrismaClient } from "./generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { errorMiddleware } from "./middlewares/errors";
import orderRoutes from "./routes/order.routes";

const app = express();
app.use(express.json());

app.use("/api", rootRouter);
app.use("/api", orderRoutes);

const adapter = new PrismaMariaDb({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "selvi",
    database: "ecommerce",
    connectionLimit: 5
});

export const prismaClient = new PrismaClient({ adapter });

app.use(errorMiddleware);

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});