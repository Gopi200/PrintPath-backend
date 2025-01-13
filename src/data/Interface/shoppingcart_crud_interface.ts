import { ShoppingCartBusinessModel } from "../../business/model/shopping_cart_business_model";

export interface ShoppingCartCrudInterface {
    create(): string;
    read(User_email: String):Promise<ShoppingCartBusinessModel[]>;
    delete(User_email:string, ProjectTier_createdAt:string):Promise<void>;
}