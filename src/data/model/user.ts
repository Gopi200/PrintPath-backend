import * as bcrypt from 'bcryptjs';
import { pool } from "../../util/database";
import { FieldPacket, RowDataPacket } from "mysql2";
import { UserBusinessModel } from "../../business/model/user";
import { UserData as UserData } from "../../util/json_objects";
import { UserCredentialSingleton as UserSingleton } from "../../util/user_factory_singleton";


export class UserDataModel {
    users: UserBusinessModel[];

    constructor() {
        this.users = [];
    }

    private cacheUser(userData: UserData): void {
        for (let i = 0; i < this.users.length; i++) {
            if (this.users[i].getEmail() == userData.email) {
                return;
            }
        }
        this.users.push(UserSingleton.initializer().createUserBusinessModel(userData));
    }

    async createUser(userData: UserData): Promise<boolean> {
        let returnValue: boolean = true;
        const password = bcrypt.hashSync(userData.password, 10);

        try {
            // Pool.query() allows multiple queries, the standard Pool.execute() does not.
            // The result is an array of the results of the multiple queries.
            const [results, _field]: [RowDataPacket[][], FieldPacket[]] = await pool.promise().query<RowDataPacket[][]>(
                // TODO: See if you can leave out fields that aren't being passed data.
                `
INSERT INTO Address (Country_abbreviation, countrySpecification, street, houseNumber, city, postalCode) VALUES ((SELECT abbreviation FROM Country WHERE name = ?), ?, ?, ?, ?, ?);
INSERT INTO User (username, email, firstName, lastName, shippingHouseNumber, shippingPostalCode) VALUES (?, ?, ?, ?, ?, ?);
INSERT INTO Password (User_email, salt, password) VALUES (?, ?, ?);
`,
                [
                    userData.country, "", userData.street, userData.houseNumber, userData.city, userData.postalCode,
                    userData.username, userData.email, userData.firstName, userData.lastName, userData.houseNumber, userData.postalCode,
                    userData.email, "", password
                ]);

            this.cacheUser(userData);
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

    // TODO: Below functions have repeating code, see how much that can be avoided.
    public async getUserPasswordUsername(username: string): Promise<UserBusinessModel | null> {
        let returnValue: UserBusinessModel | null = null;

        try {
            // TODO: Get more data out of the query.
            const [results, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute<RowDataPacket[]>("SELECT User.*, Password.password FROM User INNER JOIN Password ON User.email = Password.User_email WHERE User.username = ?;", [username]);
            let userData: UserData = results[0] as UserData;
            // TODO: Optimize below.
            this.cacheUser(userData);
            console.log(this.users);
            returnValue = UserSingleton.initializer().createUserBusinessModel(userData);
        } catch (error) {
            returnValue = null;
        }

        return returnValue;
    }

    public async getUserPasswordEmail(email: string): Promise<UserBusinessModel | null> {
        let returnValue: UserBusinessModel | null = null;

        try {
            // TODO: Get more data out of the query.
            const [results, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute<RowDataPacket[]>("SELECT User.*, Password.password FROM User INNER JOIN Password ON User.email = Password.User_email WHERE User.email = ?;", [email]);
            let userData: UserData = results[0] as UserData;
            // TODO: Optimize below.
            this.cacheUser(userData);
            console.log(this.users);
            returnValue = UserSingleton.initializer().createUserBusinessModel(userData);
        } catch (error) {
            returnValue = null;
        }

        return returnValue;
    }
}