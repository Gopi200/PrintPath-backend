import { businessmodel } from "../business/model/UserCredentials";
import { UserCredentailsData } from "./JSONObjects";

export class UserCredentialSingleton {

    private static obj: UserCredentialSingleton | null = null;

    private constructor() {
    }

    public static initializer(): UserCredentialSingleton {
        if (UserCredentialSingleton.obj == null) {
            UserCredentialSingleton.obj = new UserCredentialSingleton();
        }
        return UserCredentialSingleton.obj;
    }

    public createUserCredential(UserCredentialsDatabaseRow: UserCredentailsData): businessmodel.UserCredentials {
        console.log(UserCredentialsDatabaseRow); // TODO Remove line.
        let returnValue: businessmodel.UserCredentials = new businessmodel.UserCredentials(UserCredentialsDatabaseRow.username, UserCredentialsDatabaseRow.password);
       return returnValue;
    }

    public createUserCredentials(UserCredentialsDatabaseRows: UserCredentailsData[]): businessmodel.UserCredentials[] {
        let returnValueArray: businessmodel.UserCredentials[] = [];
        for(let i = 0; i < UserCredentialsDatabaseRows.length; i++) {
           let foo: businessmodel.UserCredentials = new businessmodel.UserCredentials(UserCredentialsDatabaseRows[i].username, UserCredentialsDatabaseRows[i].password);
           returnValueArray.push(foo);
        }
       return returnValueArray;
    }
}