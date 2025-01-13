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

    async deleteShoppingCartProduct(req: Request, res: Response) {
        const User_email = req.params.useremail;
        const ProjectTier_createdAt = req.params.project_tier_created_at;
    
        if (typeof User_email === 'string' && (typeof ProjectTier_createdAt === 'string' || typeof ProjectTier_createdAt === 'number')) {
            console.log("Valid parameters:", User_email, ProjectTier_createdAt);
            const products: void = await this.shoppingCartService.deleteShoppingCartProduct(User_email, ProjectTier_createdAt);
            res.status(200).json(products);
        } else if (User_email == null || ProjectTier_createdAt == null) {
            res.status(400).json({ message: `Missing one of the parameters: User_email = ${User_email}, project_tier_created_at = ${ProjectTier_createdAt}` });
        } else {
            res.status(404).json({ message: 'Invalid parameters' });
        }
    }
}