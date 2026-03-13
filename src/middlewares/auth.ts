import type { Request, Response, NextFunction } from "express";
import { UnauthorizedException } from "../exceptions/unauthorized";
import { ErrorCode } from "../exceptions/root";
import { JWT_SECRET } from "../secrets";
import jwt from "jsonwebtoken";
import { prismaClient } from "../index";

const authMiddleware = async(req: Request, res: Response, next: NextFunction) => {
    //extract the token from header
    console.log("authMiddleware hit")
    const token = req.headers.authorization?.split(" ")[1]

    //if token is not present throw error 
    if(!token){
        console.log("no token found")
        return next(new UnauthorizedException("Unauthorized", ErrorCode.UNAUTHORIZED))
    }
    try {
    //if the token is present, verfiy the token and extact the payload
    const payload = jwt.verify(token!, JWT_SECRET) as any
    console.log("payload:", payload)

    //to get the user from the payload
    const user = await prismaClient.user.findFirst({where: {id: payload.userId}})
    console.log("user:", user)
        if(!user){
            return next(new UnauthorizedException("Unauthorized", ErrorCode.UNAUTHORIZED))
        }

    //to attach the user to the current request object 
    req.user = user
    next()

    } catch (error) {
        console.log("auth error:", error)
        next(new UnauthorizedException("Unauthorized", ErrorCode.UNAUTHORIZED))
    }

    
}

export default authMiddleware;