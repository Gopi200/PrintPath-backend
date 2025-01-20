import { RowDataPacket } from "mysql2";
import { pool } from "../../util/database";
import { ShoppingCartBusinessModel, ShoppingCart } from "../../business/model/shopping_cart_business_model";


/**
 * The project data model class
 * @author Denny Ye
 */
export class ShoppingCartDataModel {
    /**
     * Gets product details from the database.
     * @param User_email The user's emails to which the shopping cart belongs.
     * @returns shoppingcart business model or an empty array.
     */
    async getProducts(User_email: String): Promise<ShoppingCartBusinessModel[]> {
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
        const shoppingCartBusinessModel: ShoppingCartBusinessModel[] = [];
        rows.forEach(row => {
            const shoppingCart: ShoppingCart = row as ShoppingCart;
            shoppingCartBusinessModel.push(new ShoppingCartBusinessModel(shoppingCart.User_email, shoppingCart.amount, shoppingCart.ProjectTier_Project_User_email, shoppingCart.ProjectTier_Project_createdAt, shoppingCart.ProjectTier_createdAt, shoppingCart.name, shoppingCart.price, shoppingCart.imagePath))
        });
        return shoppingCartBusinessModel;
    }

    /**
     * deletes the product from the database.
     * @param User_email The user's emails to which the shopping cart belongs.
     * @param ProjectTier_createdAt The timestamp at which the project tier was created.
     * @param ProjectTier_Project_createdAt The timestamp at which the project tier's project was created.
     */
    async deleteProduct(User_email: string, ProjectTier_createdAt: string, ProjectTier_Project_createdAt: string): Promise<void> {
        try {
            // Voer de DELETE query uit
            const [result]: any[] = await pool.promise().execute(
                `DELETE FROM PrintPath.ShoppingCartEntry 
                WHERE User_email = ? AND ProjectTier_createdAt = FROM_UNIXTIME(?) AND ProjectTier_Project_createdAt = FROM_UNIXTIME(?)`,
                [User_email, ProjectTier_createdAt, ProjectTier_Project_createdAt]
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
    /**
     * updates the amount of the product
     * @param User_email The user's emails to which the shopping cart belongs.
     * @param ProjectTier_createdAt The timestamp at which the project tier was created.
     * @param ProjectTier_Project_createdAt The timestamp at which the project tier's project was created.
     * @param Amount The quantity of a product.
     * @returns An updated product or nothing. 
     */
    async updateProduct(User_email: string, ProjectTier_createdAt: number, ProjectTier_Project_createdAt: number, Amount: number): Promise<ShoppingCartBusinessModel> {
        const [result]: any[] = await pool.promise().execute(
            `UPDATE PrintPath.ShoppingCartEntry SET amount = ? WHERE (User_email = ?) and (ProjectTier_Project_createdAt = FROM_UNIXTIME(?)) and (ProjectTier_createdAt = FROM_UNIXTIME(?))`, [Amount, User_email, ProjectTier_Project_createdAt, ProjectTier_createdAt]
        );

        if (result && result.affectedRows > 0) {
            console.log(`Product updated: ${result.affectedRows} row affected.`);
        } else {
            const errorMessage = `Failed to update the product. No matching product found for the given identifiers (User_email: ${User_email}, ProjectTier_Project_createdAt: ${ProjectTier_Project_createdAt}, ProjectTier_createdAt: ${ProjectTier_createdAt})`;
            console.error(errorMessage);
        }
        return result;
    }
}