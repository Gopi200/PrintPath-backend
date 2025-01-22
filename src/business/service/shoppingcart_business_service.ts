import { ShoppingCartDataInterface } from "../../data/interface/shoppingcart_data_interface";
import { ShoppingCartBusinessModel } from "../model/shopping_cart_business_model";

/**
 * The shoppingcart business service class
 * @author Denny Ye
 */
export class ShoppingCartBusinessService {
    private shoppingCartDataInterface:ShoppingCartDataInterface;
    /**
     * Creates an object of the shoppingcart business service class.
     * @author Denny Ye
     * @param shoppingCartDataInterface A shoppingcart data interface object.
     */
    public constructor(shoppingCartDataInterface:ShoppingCartDataInterface) {
        this.shoppingCartDataInterface = shoppingCartDataInterface;
    }

    getShoppingCartProducts(User_email:string) : Promise<ShoppingCartBusinessModel[]> {
        return this.shoppingCartDataInterface.read(User_email);
    }

    deleteShoppingCartProduct(User_email:string, ProjectTier_createdAt:string, ProjectTier_Project_createdAt:string) : Promise<void> {
        return this.shoppingCartDataInterface.delete(User_email, ProjectTier_createdAt, ProjectTier_Project_createdAt);
    }

    updateShoppingCartAmount(User_email:string, ProjectTier_createdAt:number, ProjectTier_Project_createdAt:number, Amount:number) : Promise<ShoppingCartBusinessModel> {
        return this.shoppingCartDataInterface.update(User_email, ProjectTier_createdAt, ProjectTier_Project_createdAt, Amount);
    }

    appendProductToCart(User_email:string, username:string, ProjectTier_createdAt:number, ProjectTier_Project_createdAt:number) : Promise<ShoppingCartBusinessModel | null> {
        return this.shoppingCartDataInterface.create(User_email, username, ProjectTier_createdAt, ProjectTier_Project_createdAt);
    }
}