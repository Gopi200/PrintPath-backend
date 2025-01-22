import { Request, Response } from "express";
import { ShoppingCartBusinessService } from "../business/service/shoppingcart_business_service";
import { ShoppingCartBusinessModel } from "../business/model/shopping_cart_business_model";
import { UserController } from "./user_controller";

/**
 * The shoppingcart controller class
 * @author Denny Ye
 */
export class ShoppingCartController {

    private shoppingCartService: ShoppingCartBusinessService;
    /**
     * Creates an object of the shoppingcart controller class.
     * @author Denny Ye
     * @param shoppingCartService A shoppingcart business service object.
     */
    public constructor(shoppingCartService: ShoppingCartBusinessService) {
        this.shoppingCartService = shoppingCartService;
    }

    /**
     * Takes a request for retrieving the shoppingcart products and sends the result back.
     * @author Denny Ye
     * @param req The express request object.
     * @param res The express response object.
    */
    async getShoppingCartProducts(req: Request, res: Response) {
        const email = UserController.initializer().checkAuthorization(req.headers);

        if (email != null) {
            const products: ShoppingCartBusinessModel[] = await this.shoppingCartService.getShoppingCartProducts(email);
            res.status(200).json(products);
        } else {
            res.sendStatus(401);
        }
    }
    /**
     * Takes a request for deleting the shoppingcart products and sends the result back.
     * @author Denny Ye
     * @param req The express request object.
     * @param res The express response object.
     */
    async deleteShoppingCartProduct(req: Request, res: Response) {
        const email = UserController.initializer().checkAuthorization(req.headers);
        if (email != null) {
            const ProjectTier_createdAt = req.params.project_tier_created_at;
            const ProjectTier_Project_createdAt = req.params.project_tier_project_created_at;
            if (typeof email === 'string' && typeof ProjectTier_createdAt === 'string' && typeof ProjectTier_Project_createdAt === 'string') {
                const products: void = await this.shoppingCartService.deleteShoppingCartProduct(email, ProjectTier_createdAt, ProjectTier_Project_createdAt);
                res.status(200).json(products);
            } else if (email == null || ProjectTier_createdAt == null) {
                res.status(400).json({ message: `Missing one of the parameters: email = ${email}, project_tier_created_at = ${ProjectTier_createdAt}, ProjectTier_Project_createdAt = ${ProjectTier_Project_createdAt}` });
            } else {
                res.status(404).json({ message: `Invalid parameters:  email = ${email}, project_tier_created_at = ${ProjectTier_createdAt}, ProjectTier_Project_createdAt = ${ProjectTier_Project_createdAt}` });
            }
        } else {
            res.sendStatus(401);
        }
    }
    /**
     * Takes a request for updating the quantity of the product and sends the result back
     * @author Denny Ye
     * @param req The express request object.
     * @param res The express response object.
     */
    async updateShoppingCartAmount(req: Request, res: Response) {
        const email = UserController.initializer().checkAuthorization(req.headers);
        const ProjectTier_createdAt = req.body.project_tier_created_at;
        const ProjectTier_Project_createdAt = req.body.ProjectTier_Project_createdAt;
        const Amount = req.body.amount;

        if (email != undefined) {
            if (typeof email !== 'undefined' && typeof ProjectTier_createdAt !== 'undefined' && typeof ProjectTier_Project_createdAt !== 'undefined' && typeof Amount !== 'undefined') {
                const products: ShoppingCartBusinessModel = await this.shoppingCartService.updateShoppingCartAmount(email!, ProjectTier_createdAt, ProjectTier_Project_createdAt, Amount);
                res.status(200).json(products);
            } else if (email == null || ProjectTier_createdAt == null || ProjectTier_Project_createdAt == null) {
                res.status(400).json({ message: `Missing one of the parameters: email = ${email}, project_tier_created_at = ${ProjectTier_createdAt}, ProjectTier_Project_createdAt = ${ProjectTier_Project_createdAt}` });
            } else {
                res.sendStatus(401);
            }
        } else {
            res.sendStatus(401);
        }
    }
    /**
     * Adds a prodcut to the shoppingcart.
     * @author Denny Ye
     * @param req The express request object.
     * @param res The express response object.
     */
    async addToShoppingCart(req: Request, res: Response) {
        try {
            const email = UserController.initializer().checkAuthorization(req.headers);
            const ProjectTier_createdAt = req.body.unixTImestamp_projectTier;
            const ProjectTier_Project_createdAt = req.body.unixTImestamp_projectTierProject;
            const username = req.body.username;
    
            if (email != undefined) {
                if (username != undefined && ProjectTier_createdAt != undefined && ProjectTier_Project_createdAt != undefined) {
                    const result = await this.shoppingCartService.appendProductToCart(email!, username, ProjectTier_createdAt, ProjectTier_Project_createdAt);
    
                    if (result == null) {
                        res.status(200).json({ message: 'Product already exists in your cart' });
                    } else {
                        res.status(201).json(result);
                    }
                } else if (ProjectTier_createdAt == null || ProjectTier_Project_createdAt == null) {
                    res.status(400).json({ message: `Missing one of the parameters: username: ${username}, project_tier_created_at = ${ProjectTier_createdAt}, ProjectTier_Project_createdAt = ${ProjectTier_Project_createdAt}` });
                } else {
                    res.sendStatus(401);
                }
            } else {
                res.sendStatus(401);
            }
        } catch (error) {
            throw error
        }
    }
}