import { ShoppingCartBusinessModel } from "../../business/model/shopping_cart_business_model";

export interface ShoppingCartCrudInterface {
    create(): string;
    read(User_email: String):Promise<ShoppingCartBusinessModel[]>;
}