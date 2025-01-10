import { pool } from "../../util/database";
import { FieldPacket, RowDataPacket } from "mysql2";
import { UserBusinessModel } from "../../business/model/user_business_model";
import { UserCredentailsData as UserData } from "../../util/json_objects";
import { UserCredentialSingleton as UserSingleton } from "../../util/user_factory_singleton";


export class UserDataModel {
    users: UserBusinessModel[];

    constructor() {
        this.users = [];
    }

    async createUser(username: string, password: string, email: string, firstName: string, lastName: string, country: string, street: string, houseNumber: string, city: string, postalCode: string): Promise<boolean> {
        let returnValue: boolean = true;

        try {
            // Pool.query() allows multiple queries, the standard Pool.execute() does not.
            // The result is an array of the results of the multiple queries.
            const [results, _field]: [RowDataPacket[][], FieldPacket[]] = await pool.promise().query<RowDataPacket[][]>(
                // SELECT 1 could also be SELECT *, but is an optimization for older databases.
                `
INSERT INTO Address (Country_abbreviation, countrySpecification, street, houseNumber, city, postalCode) VALUES ((SELECT abbreviation FROM Country WHERE name = ?), ?, ?, ?, ?, ?);
INSERT INTO User (username, email, firstName, lastName, shippingHouseNumber, shippingPostalCode) VALUES (?, ?, ?, ?, ?, ?);
INSERT INTO Password (User_email, salt, password) VALUES (?, ?, ?);
`,
                [
                    country, "", street, houseNumber, city, postalCode,
                    username, email, firstName, lastName, houseNumber, postalCode,
                    email, "", password // TODO: Needs salt/hash.
                ]);
        } catch (error) {
            console.log(error);
            returnValue = false;
        }

        return returnValue;
    }

    public async getUserPassword(user: string): Promise<UserBusinessModel | null> {
        // TODO: Add error handling for when there is no user.
        // TODO: This line doesn't do anything, remove or integrate.
        let returnValue: UserBusinessModel | null = null;

        // TODO: Find another solution that isn't RegEx.
        if (RegExp(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,5})+$/, 'g').exec(user)) {
            return this.getUserPasswordEmail(user)
        } else {
            return this.getUserPasswordUsername(user);
        }
    }

    // TODO: Below functions have repeating code, see if that can be avoided.
    public async getUserPasswordUsername(username: string): Promise<UserBusinessModel | null> {
        let returnValue: UserBusinessModel | null = null;

        try {
            const [results, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute<RowDataPacket[]>("SELECT User.email, Password.password FROM User INNER JOIN Password ON User.email = Password.User_email WHERE User.username = ?;", [username]);
            let userData: UserData = results[0] as UserData;
            userData.username = username;
            returnValue = UserSingleton.initializer().createUserCredential(userData);
        } catch (error) {
            returnValue = null;
        }

        return returnValue;
    }

    public async getUserPasswordEmail(email: string): Promise<UserBusinessModel | null> {
        let returnValue: UserBusinessModel | null = null;

        try {
            const [results, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute<RowDataPacket[]>("SELECT User.username, Password.password FROM User INNER JOIN Password ON User.email = Password.User_email WHERE User.email = ?;", [email]);
            let userData: UserData = results[0] as UserData;
            userData.email = email;
            returnValue = UserSingleton.initializer().createUserCredential(userData);
        } catch (error) {
            returnValue = null;
        }

        return returnValue;
    }
}