import { pool } from "../../util/database";
import { FieldPacket, RowDataPacket } from "mysql2";
import { UserCredentialsBusinessModel } from "../../business/model/user_credentials_business_model";
import { UserCredentailsData } from "../../util/JSONObjects";
import { UserCredentialSingleton } from "../../util/user_factory_singleton";


export class UserDataModel {
    public async getUserPassword(user: string): Promise<UserCredentialsBusinessModel | null> {
        // TODO: Add error handling for when there is no user.
        // TODO: This line doesn't do anything, remove or integrate.
        let returnValue: UserCredentialsBusinessModel | null = null;

        //TODO Split into new functions getUserPasswordUsername and getUserPasswordEmail.
        return RegExp(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,5})+$/, 'g').exec(user) ? this.getUserPasswordEmail(user)
            : this.getUserPasswordUsername(user);
    }

    // TODO: Below functions have repeating code, see if that can be avoided.
    public async getUserPasswordUsername(username: string): Promise<UserCredentialsBusinessModel | null> {
        let returnValue: UserCredentialsBusinessModel | null = null;

        try {
            const [results, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute<RowDataPacket[]>("SELECT User.username, Password.password FROM User INNER JOIN Password ON User.email = Password.User_email WHERE User.username = ?;", [username]);
            returnValue = UserCredentialSingleton.initializer().createUserCredential(results[0] as UserCredentailsData);
        } catch (error) {
            console.log(error);
        }

        return returnValue
    }

    public async getUserPasswordEmail(email: string): Promise<UserCredentialsBusinessModel | null> {
        let returnValue: UserCredentialsBusinessModel | null = null;

        try {
            const [results, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute<RowDataPacket[]>("SELECT User.username, Password.password FROM User INNER JOIN Password ON User.email = Password.User_email WHERE User.email = ?;", [email]);
            returnValue = UserCredentialSingleton.initializer().createUserCredential(results[0] as UserCredentailsData);
        } catch (error) {
            // TODO: Better error handling so the frontend is aware of the error instead of getting no response.
            console.log(error);
        }

        return returnValue;
    }
}