import { UserBusinessModel } from "../business/model/user_business_model";
import { UserData } from "./json_objects";

/**
 * Used to turn UserData into UserBusinessModel.
 * @author Dewin van Zaanen
 */
export class UserCredentialSingleton {

    private static obj: UserCredentialSingleton | null = null;

    private constructor() { }

    /**
     * Gives the only instance of UserCredentialSingleton and makes it if it doesn't exist yet.
     * @returns Returns the only instance of UserCredentialSingleton.
     * @author Dewin van Zaanen
     */
    public static initializer(): UserCredentialSingleton {
        if (UserCredentialSingleton.obj == null) {
            UserCredentialSingleton.obj = new UserCredentialSingleton();
        }
        return UserCredentialSingleton.obj;
    }

    /**
     * Creates a UserBusinessModel with the given data.
     * @param UserDatabaseRow UserData given by the database.
     * @returns Returns the created UserBusinessModel.
     * @author Dewin van Zaanen
     */
    public createUserBusinessModel(UserDatabaseRow: UserData): UserBusinessModel {
        let userBusinessModel: UserBusinessModel = new UserBusinessModel(
            UserDatabaseRow.username,
            UserDatabaseRow.email,
            UserDatabaseRow.password,
            UserDatabaseRow.firstName,
            UserDatabaseRow.lastName,
            UserDatabaseRow.description,
            UserDatabaseRow.profilePicturePath,
            UserDatabaseRow.UserRole_name,
            UserDatabaseRow.shippingHouseNumber,
            UserDatabaseRow.shippingPostalCode,
            UserDatabaseRow.billingHouseNumber,
            UserDatabaseRow.billingPostalCode,
            UserDatabaseRow.country,
            UserDatabaseRow.city,
            UserDatabaseRow.street
        );

        return userBusinessModel;
    }
}