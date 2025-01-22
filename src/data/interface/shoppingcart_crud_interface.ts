import { ShoppingCartBusinessModel } from "../../business/model/shopping_cart_business_model";

/**
 * the shoppingcart crud interface.
 * @author Denny Ye
 */
export interface ShoppingCartCrudInterface {
    create(User_email: string, username:string, ProjectTier_createdAt: number, ProjectTier_Project_createdAt: number):Promise<ShoppingCartBusinessModel | null>;
    read(User_email: String):Promise<ShoppingCartBusinessModel[]>;
    delete(User_email:string, ProjectTier_createdAt:string, ProjectTier_Project_createdAt: string):Promise<void>;
    update(User_email:string, ProjectTier_createdAt:number, ProjectTier_Project_createdAt: number, Amount:number):Promise<ShoppingCartBusinessModel>;
}