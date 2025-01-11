import { ShoppingCartDataInterface } from "../../data/Interface/shoppingcart_data_interface";
import { ShoppingCartBusinessModel } from "../model/shopping_cart_business_model";

export class ShoppingCartBusinessService {
    private shoppingCartDataInterface:ShoppingCartDataInterface;
    public constructor(shoppingCartDataInterface:ShoppingCartDataInterface) {
        this.shoppingCartDataInterface = shoppingCartDataInterface;
    }

    getShoppingCartProducts(User_email:String) : Promise<ShoppingCartBusinessModel[]> {
        return this.shoppingCartDataInterface.read(User_email);
    }
}