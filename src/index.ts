import express from "express";
import type {Express, Request, Response} from "express"
import { PORT } from "./secrets";
import rootRouter from "./routes/index";
import { PrismaClient } from "./generated/prisma/client"
import { PrismaMariaDb } from "@prisma/adapter-mariadb"
import { errorMiddleware } from "./middlewares/errors";
import orderRoutes from "./routes/order.routes";


const app = express();
app.use(express.json())


app.use("/api", rootRouter)
app.use("/api", orderRoutes)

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
export const prismaClient = new PrismaClient({ adapter }).$extends({
    result: {
        address:{
            formattedAddress: {
                needs: {
                    lineOne: true,
                    lineTwo: true,
                    city: true,
                    country: true, 
                    pincode: true
                },
                compute: (addr) =>{
                    return `${addr.lineOne}, ${addr.lineTwo}, ${addr.city}, ${addr.country}, ${addr.pincode}`
                }
            }
        }
    }
})

app.use(errorMiddleware)

app.listen(PORT, ()=> {
    console.log(`Server is running on ${PORT}`)
} )