/**
 * Interface for shoppingcart products as received from the database
 * @author Denny Ye
 */
export interface ShoppingCart {
    User_email: String;
    amount: Number;
    ProjectTier_Project_User_email: String;
    ProjectTier_Project_createdAt: String;
    ProjectTier_createdAt: String;

    name: String;
    price: Number;
    imagePath: String;
}
/**
 * Shoppingcart business model class
 * @author Denny Ye
 */
export class ShoppingCartBusinessModel {
    public User_email: String;
    public amount: Number;
    public ProjectTier_Project_User_email: String;
    public ProjectTier_Project_createdAt: String;
    public ProjectTier_createdAt: String;

    public name: String;
    public price: Number;
    public imagePath: String;
    /**
     * Creates an object of the shoppingcart business model class
     * @param User_email The user's email.
     * @param amount  The quantity of the product.
     * @param ProjectTier_Project_User_email The creator's email of the project tier's project.
     * @param ProjectTier_Project_createdAt The timestamp of the project tier's project was created.
     * @param ProjectTier_createdAt The timestamp of when the project tier was created.
     * @param name The name of the project.
     * @param price The price of the project.
     * @param imagePath The image path of the project.
     */
    public constructor(User_email: String, amount: Number, ProjectTier_Project_User_email: String, ProjectTier_Project_createdAt: String, ProjectTier_createdAt: String, name: String, price: Number, imagePath: String) {
        this.User_email = User_email;
        this.amount = amount;
        this.ProjectTier_Project_User_email = ProjectTier_Project_User_email;
        this.ProjectTier_Project_createdAt = ProjectTier_Project_createdAt;
        this.ProjectTier_createdAt = ProjectTier_createdAt;

        this.name = name;
        this.price = price;
        this.imagePath = imagePath;
    }
}