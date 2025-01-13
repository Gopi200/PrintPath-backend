import { ShoppingCartCrudInterface } from "./shoppingcart_crud_interface";
import { ShoppingCartDataModel } from "../models/shoppingcart_data_model";
import { ShoppingCartBusinessModel } from "../../business/model/shopping_cart_business_model";

export class ShoppingCartDataInterface implements ShoppingCartCrudInterface {

    private shoppingCartDataModel:ShoppingCartDataModel;
    public constructor(shoppingCartDataModel:ShoppingCartDataModel) {
        this.shoppingCartDataModel = shoppingCartDataModel;
    }

    create(): string {
        throw new Error("Method not implemented.");
    }

    public async read(User_email: String):Promise<ShoppingCartBusinessModel[]> {
        return this.shoppingCartDataModel.getProducts(User_email);
    }
    update(): void {
        throw new Error("Method not implemented.");
    }
    delete(User_email: string, ProjectTier_createdAt: string):Promise<void> {
        return this.shoppingCartDataModel.deleteProduct(User_email, ProjectTier_createdAt);
    }
}