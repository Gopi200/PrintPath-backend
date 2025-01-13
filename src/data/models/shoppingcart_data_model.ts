import { RowDataPacket } from "mysql2";
import { pool } from "../../util/database";
import { ShoppingCartBusinessModel, ShoppingCart } from "../../business/model/shopping_cart_business_model";

export class ShoppingCartDataModel {
    async getProducts(User_email:String) : Promise<ShoppingCartBusinessModel[]>{
        const [rows] = await pool.promise().execute<RowDataPacket[]>(`SELECT 
    User_email,
    amount,
    ProjectTier_Project_User_email,
    ProjectTier_createdAt,
    ProjectTier_Project_createdAt,
    price,
    name,
    imagePath
FROM 
    PrintPath.ShoppingCartEntry
INNER JOIN 
    PrintPath.ProjectTier ON ShoppingCartEntry.ProjectTier_Project_User_email = ProjectTier.Project_User_email
WHERE 
    ShoppingCartEntry.User_email = ?`, [User_email])
        const shoppingCartBusinessModel:ShoppingCartBusinessModel[] = [];
        rows.forEach(row => {
            const shoppingCart:ShoppingCart = row as ShoppingCart;
            shoppingCartBusinessModel.push(new ShoppingCartBusinessModel(shoppingCart.User_email, shoppingCart.amount, shoppingCart.ProjectTier_Project_User_email, shoppingCart.ProjectTier_Project_createdAt, shoppingCart.ProjectTier_createdAt, shoppingCart.name, shoppingCart.price, shoppingCart.imagePath))
        });
        return shoppingCartBusinessModel;
    }

    async deleteProduct(User_email: string, ProjectTier_createdAt: string): Promise<void> {
        try {
            // Voer de DELETE query uit
            const [result]: any[] = await pool.promise().execute(
                `DELETE FROM PrintPath.ShoppingCartEntry 
                WHERE User_email = ? AND ProjectTier_createdAt = FROM_UNIXTIME(?)`, 
                [User_email, ProjectTier_createdAt]
            );

            if (result && result.affectedRows > 0) {
                console.log(`Product deleted: ${result.affectedRows} row affected.`);
            } else {
                console.log('Product not found.');
            }
        } catch (error) {
            console.error('Something went wrong:', error);
            throw error;
        }
    }
    
    
}