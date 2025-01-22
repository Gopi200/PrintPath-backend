import { ShoppingCartCrudInterface } from "./shoppingcart_crud_interface";
import { ShoppingCartDataModel } from "../model/shoppingcart_data_model";
import { ShoppingCartBusinessModel } from "../../business/model/shopping_cart_business_model";

/**
 * The shoppingcart data interface
 * @author Denny Ye
 */
export class ShoppingCartDataInterface implements ShoppingCartCrudInterface {

    private shoppingCartDataModel:ShoppingCartDataModel;
    public constructor(shoppingCartDataModel:ShoppingCartDataModel) {
        this.shoppingCartDataModel = shoppingCartDataModel;
    }

    public async create(User_email: string, username:string, ProjectTier_createdAt: number, ProjectTier_Project_createdAt: number):Promise<ShoppingCartBusinessModel | null> {
        return this.shoppingCartDataModel.appendProduct(User_email, username, ProjectTier_createdAt, ProjectTier_Project_createdAt);
    }
    public async read(User_email: string):Promise<ShoppingCartBusinessModel[]> {
        return this.shoppingCartDataModel.getProducts(User_email);
    }
    public async delete(User_email: string, ProjectTier_createdAt: string, ProjectTier_Project_createdAt: string):Promise<void> {
        return this.shoppingCartDataModel.deleteProduct(User_email, ProjectTier_createdAt, ProjectTier_Project_createdAt);
    }
    public async update(User_email: string, ProjectTier_createdAt: number, ProjectTier_Project_createdAt: number, Amount: number):Promise<ShoppingCartBusinessModel> {
        return this.shoppingCartDataModel.updateProduct(User_email, ProjectTier_createdAt, ProjectTier_Project_createdAt, Amount);
    }
}