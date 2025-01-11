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

export class ShoppingCartBusinessModel {
    public User_email: String;
    public amount: Number;
    public ProjectTier_Project_User_email: String;
    public ProjectTier_Project_createdAt: String;
    public ProjectTier_createdAt: String;

    public name: String;
    public price: Number;
    public imagePath: String;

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