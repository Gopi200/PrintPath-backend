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
        const ProjectTier_Project_createdAt = req.params.project_tier_project_created_at;
        if (typeof User_email === 'string' && typeof ProjectTier_createdAt === 'string' && typeof ProjectTier_Project_createdAt === 'string') {
            const products: void = await this.shoppingCartService.deleteShoppingCartProduct(User_email, ProjectTier_createdAt, ProjectTier_Project_createdAt);
            res.status(200).json(products);
        } else if (User_email == null || ProjectTier_createdAt == null) {
            res.status(400).json({ message: `Missing one of the parameters: User_email = ${User_email}, project_tier_created_at = ${ProjectTier_createdAt}, ProjectTier_Project_createdAt = ${ProjectTier_Project_createdAt}`});
        } else {
            res.status(404).json({ message: `Invalid parameters:  User_email = ${User_email}, project_tier_created_at = ${ProjectTier_createdAt}, ProjectTier_Project_createdAt = ${ProjectTier_Project_createdAt}` });
        }
    }

    async updateShoppingCartAmount(req: Request, res: Response) {
        const User_email = req.params.useremail;
        const ProjectTier_createdAt = req.body.project_tier_created_at;
        const ProjectTier_Project_createdAt = req.body.ProjectTier_Project_createdAt;
        const Amount = req.body.amount;
        if (typeof User_email === 'string' && typeof ProjectTier_createdAt === 'number' && typeof ProjectTier_Project_createdAt === 'number' && typeof Amount === 'number') {1
            const products: ShoppingCartBusinessModel = await this.shoppingCartService.updateShoppingCartAmount(User_email, ProjectTier_createdAt, ProjectTier_Project_createdAt, Amount);
            res.status(200).json(products);
        } else if (User_email == null || ProjectTier_createdAt == null || ProjectTier_Project_createdAt == null) {
            res.status(400).json({ message: `Missing one of the parameters: User_email = ${User_email}, project_tier_created_at = ${ProjectTier_createdAt}, ProjectTier_Project_createdAt = ${ProjectTier_Project_createdAt}` });
        } else {
            res.status(404).json({ message: `One of the parameters are invalid: ProjectTier_Project_createdAt: ${ProjectTier_Project_createdAt}, ProjectTier_createdAt: ${ProjectTier_createdAt}, User_email: ${User_email}, Amount: ${Amount}` });
        }

    }
}