import type { Request, Response } from "express";
import { AddressSchema } from "../schema/users";
import { NotFoundException } from "../exceptions/not-found-exception";
import { ErrorCode } from "../exceptions/root";
import { prismaClient } from "../index";


export const addAddress = async(req: Request, res: Response) => {
    console.log("addAddress hit")
    console.log("body:", req.body)
    AddressSchema.parse(req.body)
    console.log(req.body)
    
    let user: any;
    try {
        user = await prismaClient.user.findFirstOrThrow({
            where: {
                id: req.user?.id
            }
        })
    } catch (error) {
        console.log("user find error:", error) // 👈 add this
        throw new NotFoundException("User not found", ErrorCode.USER_NOT_FOUND)
    }

    try {
        const address = await prismaClient.address.create({
            data: {
                ...req.body,
                userId: user.id
            }
        })
        res.json(address)
    } catch (error) {
        console.log("address create error:", error) // 👈 add this
        throw error
    }
}


export const deleteAddress = async(req: Request, res: Response) => {
    try {
        await prismaClient.address.delete({
            where:{
                id: +req.params.id
            }
        })
        res.json({success:true})
        
    } catch (error) {
        throw new NotFoundException("Address not found", ErrorCode.USER_NOT_FOUND)
    }
}

export const listAddress = async(req: Request, res: Response) => {
    const addresses = await prismaClient.address.findMany({
        where: {
            userId: req.user.id
        }
    })
    res.json(addresses)
}