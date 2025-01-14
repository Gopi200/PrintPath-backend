import * as bcrypt from 'bcryptjs';
import { pool } from "../../util/database";
import { FieldPacket, RowDataPacket } from "mysql2";
import { UserBusinessModel } from "../../business/model/user";
import { UserData as UserData } from "../../util/json_objects";
import { UserCredentialSingleton as UserSingleton } from "../../util/user_factory_singleton";


export class UserDataModel {
    constructor() { }

    /**
     * Creates a user along with an corresponding address and password in the database with the given UserData.
    * @param userData UserData gotten from a request.
    * @returns Returns the UserBusinessModel of the user if creation is succesful, otherwise returns null.
    */
    async createUser(userData: UserData): Promise<UserBusinessModel | null> {
        const password = bcrypt.hashSync(userData.password, 10);
        let userBusinessModel: UserBusinessModel | null = null;

        try {
            // Pool.query() allows multiple queries, the standard Pool.execute() does not.
            // The result is an array of the results of the multiple queries.
            const [results, _field]: [RowDataPacket[][], FieldPacket[]] = await pool.promise().query<RowDataPacket[][]>(
                `
INSERT INTO Address (Country_abbreviation, street, houseNumber, city, postalCode) VALUES ((SELECT abbreviation FROM Country WHERE name = ?), ?, ?, ?, ?);
INSERT INTO User (username, email, firstName, lastName, shippingHouseNumber, shippingPostalCode) VALUES (?, ?, ?, ?, ?, ?);
INSERT INTO Password (User_email, password) VALUES (?, ?);
`,
                [
                    userData.country, userData.street, userData.houseNumber, userData.city, userData.postalCode,
                    userData.username, userData.email, userData.firstName, userData.lastName, userData.houseNumber, userData.postalCode,
                    userData.email, password
                ]);

            userBusinessModel = UserSingleton.initializer().createUserBusinessModel(userData);
        } catch (error) {
            console.log(error);
        }

        return userBusinessModel;
    }

    public async getUserPassword(userData: UserData): Promise<UserBusinessModel | null> {
        if (userData.email != undefined) {
            return this.getUserPasswordEmail(userData);
        } else if (userData.username != undefined) {
            return this.getUserPasswordUsername(userData);
        } else {
            return null;
        }
    }

    public async getUserPasswordUsername(userData: UserData): Promise<UserBusinessModel | null> {
        let userBusinessModel: UserBusinessModel | null = null;

        try {
            // TODO: Get more data out of the query.
            const [results, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute<RowDataPacket[]>(
                `
SELECT User.*, Password.password FROM User INNER JOIN Password ON User.email = Password.User_email WHERE User.username = ?;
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

    public async getUserPasswordEmail(userData: UserData): Promise<UserBusinessModel | null> {
        let userBusinessModel: UserBusinessModel | null = null;

        try {
            // TODO: Get more data out of the query.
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