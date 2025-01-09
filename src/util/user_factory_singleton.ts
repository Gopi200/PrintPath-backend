import { UserBusinessModel } from "../business/model/user_business_model";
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

    public createUserCredential(UserCredentialsDatabaseRow: UserCredentailsData): UserBusinessModel {
        let returnValue: UserBusinessModel = new UserBusinessModel(UserCredentialsDatabaseRow.username, UserCredentialsDatabaseRow.email, UserCredentialsDatabaseRow.password);
        return returnValue;
    }

    public createUserCredentials(UserCredentialsDatabaseRows: UserCredentailsData[]): UserBusinessModel[] {
        let returnValueArray: UserBusinessModel[] = [];

        for (let i = 0; i < UserCredentialsDatabaseRows.length; i++) {
            let userCredential: UserBusinessModel = new UserBusinessModel(UserCredentialsDatabaseRows[i].username, UserCredentialsDatabaseRows[i].email, UserCredentialsDatabaseRows[i].password);
            returnValueArray.push(userCredential);
        }

        return returnValueArray;
    }
}