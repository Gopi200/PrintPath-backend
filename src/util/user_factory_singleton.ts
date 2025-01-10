import { UserBusinessModel } from "../business/model/user";
import { UserData } from "./json_objects";

export class UserCredentialSingleton {

    private static obj: UserCredentialSingleton | null = null;

    private constructor() { }

    public static initializer(): UserCredentialSingleton {
        if (UserCredentialSingleton.obj == null) {
            UserCredentialSingleton.obj = new UserCredentialSingleton();
        }
        return UserCredentialSingleton.obj;
    }

    public createUserBusinessModel(UserDatabaseRow: UserData): UserBusinessModel {
        // TODO: There's probably a more optimized way to unpack the data from userDatabaseRow inside the UserBusinessModel constructor.
        let returnValue: UserBusinessModel = new UserBusinessModel(UserDatabaseRow.username, UserDatabaseRow.email, UserDatabaseRow.password, UserDatabaseRow.firstName, UserDatabaseRow.lastName, UserDatabaseRow.country, UserDatabaseRow.city, UserDatabaseRow.street, UserDatabaseRow.houseNumber, UserDatabaseRow.postalCode);
        return returnValue;
    }

    public createUserBusinessModels(UserDatabaseRows: UserData[]): UserBusinessModel[] {
        let returnValueArray: UserBusinessModel[] = [];

        for (let i = 0; i < UserDatabaseRows.length; i++) {
            // TODO: Outdated.
            let userCredential: UserBusinessModel = new UserBusinessModel(UserDatabaseRows[i].username, UserDatabaseRows[i].email, UserDatabaseRows[i].password);
            returnValueArray.push(userCredential);
        }

        return returnValueArray;
    }
}