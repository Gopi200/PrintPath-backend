import { Request, Response } from "express";
import { ShoppingCartBusinessService } from "../business/service/shoppingcart_business_service";
import { ShoppingCartBusinessModel } from "../business/model/shopping_cart_business_model";

export class ShoppingCartController {
    private shoppingCartService: ShoppingCartBusinessService;
    public constructor(shoppingCartService: ShoppingCartBusinessService) {
        this.shoppingCartService = shoppingCartService;
    }

    async getShoppingCartProducts(req: Request, res: Response) {
        const User_email = req.params.useremail;


        if (typeof User_email === 'string') {
            const products: ShoppingCartBusinessModel[] = await this.shoppingCartService.getShoppingCartProducts(User_email);
            res.status(200).json(products);
        } else {
            res.status(404).json({ message: 'Email is invalid' });
        }
    }
}