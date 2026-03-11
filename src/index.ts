import express from "express";
import type {Express, Request, Response} from "express"
import { PORT } from "./secrets";
import rootRouter from "./routes/index";
import { PrismaClient } from "./generated/prisma/client.js"
import { PrismaMariaDb } from "@prisma/adapter-mariadb"

const app = express();
app.use(express.json())


app.use("/api", rootRouter)

// create adapter with your database details
const adapter = new PrismaMariaDb({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "selvi",  // ← your MySQL password
    database: "ecommerce",     // ← your database name
    connectionLimit: 5
})

// pass adapter to PrismaClient
export const prismaClient = new PrismaClient({ adapter })


app.listen(PORT, ()=> {
    console.log(`Server is running on ${PORT}`)
} )