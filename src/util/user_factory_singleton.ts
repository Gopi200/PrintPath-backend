import { UserCredentialsBusinessModel } from "../business/model/user_credentials_business_model";
import { UserCredentailsData } from "./json_objects";

export class UserCredentialSingleton {

    private static obj: UserCredentialSingleton | null = null;

    private constructor() { }

    public static initializer(): UserCredentialSingleton {
        if (UserCredentialSingleton.obj == null) {
            UserCredentialSingleton.obj = new UserCredentialSingleton();
        }
        return UserCredentialSingleton.obj;
    }

    public createUserCredential(UserCredentialsDatabaseRow: UserCredentailsData): UserCredentialsBusinessModel {
        let returnValue: UserCredentialsBusinessModel = new UserCredentialsBusinessModel(UserCredentialsDatabaseRow.username, UserCredentialsDatabaseRow.password);
        return returnValue;
    }

    public createUserCredentials(UserCredentialsDatabaseRows: UserCredentailsData[]): UserCredentialsBusinessModel[] {
        let returnValueArray: UserCredentialsBusinessModel[] = [];

        for (let i = 0; i < UserCredentialsDatabaseRows.length; i++) {
            let userCredential: UserCredentialsBusinessModel = new UserCredentialsBusinessModel(UserCredentialsDatabaseRows[i].username, UserCredentialsDatabaseRows[i].password);
            returnValueArray.push(userCredential);
        }

        return returnValueArray;
    }
}