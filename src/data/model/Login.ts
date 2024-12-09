import { pool } from "../../util/database";
import { RowDataPacket } from "mysql2";
import { businessmodel } from "../../business/model/UserCredentials";
import { FooData, UserCredentailsData } from "../../util/JSONObjects";
import { UserCredentialSingleton } from "../../util/UserCredentialsSingleton";

export namespace mysqlData {
    export class Login {
        public async getUserPassword(user: string): Promise<businessmodel.UserCredentials | null> {
            // TODO Add error handling for when there is no user.
            let returnValue: businessmodel.UserCredentials | null = null;

            console.log(user); // TODO Remove line.

            //TODO Split into new functions getUserPasswordUsername and getUserPasswordEmail.
            return RegExp(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,5})+$/, 'g').exec(user) ? this.getUserPasswordEmail(user)
                : this.getUserPasswordUsername(user);
        }

        public async getUserPasswordUsername(username: string): Promise<businessmodel.UserCredentials | null> {
            let returnValue: businessmodel.UserCredentials | null = null;
            try {
                // TODO Add types.
                const [results, _field] = await pool.promise().execute<RowDataPacket[]>("SELECT User.username, Password.password FROM User INNER JOIN Password ON User.email = Password.User_email WHERE User.username = ?;", [username]);
                console.log(username) // TODO Remove line.
                returnValue = UserCredentialSingleton.initializer().createUserCredential(results[0] as UserCredentailsData);
            } catch (error) {
                console.log(error);
            }

            return returnValue
        }

        public async getUserPasswordEmail(email: string): Promise<businessmodel.UserCredentials | null> {
            let returnValue: businessmodel.UserCredentials | null = null;

            console.log("We are in Email land"); // TODO Remove line.
            try {
                // TODO Add types.
                const [results, _field] = await pool.promise().execute<RowDataPacket[]>("SELECT User.username, Password.password FROM User INNER JOIN Password ON User.email = Password.User_email WHERE User.email = ?;", [email]);
                returnValue = UserCredentialSingleton.initializer().createUserCredential(results[0] as UserCredentailsData);
            } catch (error) {
                // TODO Better error handling so the frontend is aware of the error instead of getting no response.
                console.log(error);
            }

            return returnValue;
        }
    }
}