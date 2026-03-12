import type{ Request, Response } from "express";
import { prismaClient } from "../index";

export const createOrder = async(req: Request, res: Response) => {
    //to create transcation
    //to list all the cart items and proceed if cart is not empty
    //calculate the total amount
    //fetch address of user
    //to define computed field for formatted address on address module
    //we will create order and order products
    //create event
    //to empty the cart

    return await prismaClient.$transaction(async(tx) => {
        const cartItems = await tx.cartItem.findMany({
            where: {
                userId: req.user.id
            },
            include: {
                product: true
            }
        })
        if( cartItems.length == 0){
            res.json({message: "cart is empty"})
        }
        const price = cartItems.reduce((prev, current) => {
            return prev + (current.quantity * +current.product.price )
        }, 0);
        
        const address = await tx.address.findFirst({
            where: {
                id: req.user.defaultShippingAddress
            }
        })
        const order = await tx.order.create({
            data: {
                userId: req.user.id,
                netAmount: price,
                address: address.formattedAddress,
                products: {
                    create: cartItems.map((cart) => {
                        return {
                            productId: cart.productId,
                            quantity: cart.quantity
                        }
                    })
                }
            }
        })
        const orderEvent = await tx.orderEvent.create({
            data: {
                orderId: order.id,
            }
        })
        await tx.cartItem.deleteMany({
            where: {
                userId: req.user.id
            }
        })
        return res.json(order)
    })
}

export const listOrders =  async(req: Request, res: Response) => {

}

export const cancelOrder = async(req: Request, res: Response) => {

}

export const getOrderById = async(req: Request, res: Response) => {

}