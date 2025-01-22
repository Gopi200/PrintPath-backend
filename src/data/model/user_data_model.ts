import * as bcrypt from 'bcryptjs';
import { pool } from "../../util/database";
import { FieldPacket, RowDataPacket } from "mysql2";
import { UserBusinessModel } from "../../business/model/user_business_model";
import { UserData as UserData } from "../../util/json_objects";
import { UserCredentialSingleton as UserSingleton } from "../../util/user_factory_singleton";

/**
 * Used to make database queries about users.
 * @author Dewin van Zaanen
 */
export class UserDataModel {
    constructor() { }

    /**
     * Creates a user along with an corresponding address and password in the database with the given UserData.
    * @param userData UserData gotten from a request.
    * @returns Returns the UserBusinessModel of the user if creation is succesful, otherwise returns null.
    * @author Dewin van Zaanen
    */
    async createUser(userData: UserData): Promise<UserBusinessModel | null> {
        const password = bcrypt.hashSync(userData.password.replace(/ /g, ""), 10);
        let userBusinessModel: UserBusinessModel | null = null;

        try {
            // Pool.query() allows multiple queries, the standard Pool.execute() does not.
            // The result is an array of the results of the multiple queries.
            const [_results, _field]: [RowDataPacket[][], FieldPacket[]] = await pool.promise().query<RowDataPacket[][]>(
                `
INSERT INTO Address (Country_abbreviation, street, houseNumber, city, postalCode) VALUES ((SELECT abbreviation FROM Country WHERE name = ?), ?, ?, ?, ?);
INSERT INTO User (username, email, firstName, lastName, shippingHouseNumber, shippingPostalCode) VALUES (?, ?, ?, ?, ?, ?);
INSERT INTO Password (User_email, password) VALUES (?, ?);
`,
                [
                    userData.country.trim(), userData.street.trim(), userData.shippingHouseNumber.trim(), userData.city.trim(), userData.shippingPostalCode.trim(),
                    userData.username.trim(), userData.email.trim(), userData.firstName.trim(), userData.lastName.trim(), userData.shippingHouseNumber.trim(), userData.shippingPostalCode.trim(),
                    userData.email.trim(), password
                ]);

            userBusinessModel = UserSingleton.initializer().createUserBusinessModel(userData);
        } catch (error) {
            console.log(error);
        }

        return userBusinessModel;
    }

    /**
     * Determines if the userData contains either an email or username and passes the UserData to the right function to retrieve a UserBusinessModel.
     * @param userData UserData gotten from a request.
     * @returns Returns the UserBusinessModel of the user if creation is succesful, otherwise returns null.
     * @author Dewin van Zaanen
     */
    public async getUserBusinessModel(userData: UserData): Promise<UserBusinessModel | null> {
        if (userData.email != undefined) {
            return this.getUserBusinessModelFromEmail(userData);
        } else if (userData.username != undefined) {
            return this.getUserBusinessModelFromUsername(userData);
        } else {
            return null;
        }
    }

    /**
     * Gets a UserBusinessModel from a database query that looks for a user with the given username.
     * @param userData UserData gotten from a request.
     * @returns Returns the UserBusinessModel of the user if creation is succesful, otherwise returns null.
     * @author Dewin van Zaanen
     */
    private async getUserBusinessModelFromUsername(userData: UserData): Promise<UserBusinessModel | null> {
        let userBusinessModel: UserBusinessModel | null = null;

        try {
            const [results, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute<RowDataPacket[]>(
                `
SELECT User.*, Password.password FROM User INNER JOIN Password ON User.email = Password.User_email WHERE BINARY User.username = ?;
`,
                [userData.username]
            );

            const databaseUserData: UserData = results[0] as UserData;
            if (databaseUserData != undefined) {
                userBusinessModel = UserSingleton.initializer().createUserBusinessModel(databaseUserData);
            }
        } catch (error) {
            console.log(error);
        }

        return userBusinessModel;
    }

    /**
     * Gets a UserBusinessModel from a database query that looks for a user with the given email.
     * @param userData UserData gotten from a request.
     * @returns Returns the UserBusinessModel of the user if creation is succesful, otherwise returns null.
     * @author Dewin van Zaanen
     */
    private async getUserBusinessModelFromEmail(userData: UserData): Promise<UserBusinessModel | null> {
        let userBusinessModel: UserBusinessModel | null = null;

        try {
            const [results, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute<RowDataPacket[]>(
                `
SELECT User.*, Password.password FROM User INNER JOIN Password ON User.email = Password.User_email WHERE User.email = ?;
`,
                [userData.email]
            );
            let databaseUserData: UserData = results[0] as UserData;
            userBusinessModel = UserSingleton.initializer().createUserBusinessModel(databaseUserData);
        } catch (error) {
            console.log(error);
        }

        return userBusinessModel;
    }
}