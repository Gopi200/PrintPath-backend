import { UserCredentialsBusinessModel } from "../../business/model/user_credentials_business_model";
import { UserNameBusinessModel } from "../../business/model/user_name_business_model";
import { UserDataModel } from "../model/user_data_model";
import { UserCrudInterface } from "./crud_interface";

// export class LoginDataModelCRUD implements crudInterface {
export class UserCrud implements UserCrudInterface {
    private userDataModel: UserDataModel;

    public constructor() {
        this.userDataModel = new UserDataModel();
    }

    async createUser(username: string, password: string, email: string, firstName: string, lastName: string, country: string, street: string, houseNumber: string, city: string, postalCode: string): Promise<UserNameBusinessModel | null> {
        await this.userDataModel.createUser(username, password, email, firstName, lastName, country, street, houseNumber, city, postalCode);

        // TODO: Unsure of what to return on creates, for now returns the user input as a businessmodel version of it.
        return new UserNameBusinessModel(username);
    }
    async readUser(user: string): Promise<UserCredentialsBusinessModel | null> {
        let returnValue: UserCredentialsBusinessModel | null = null;

        returnValue = await this.userDataModel.getUserPassword(user).then((userCredentials: UserCredentialsBusinessModel | null) => {
            return userCredentials;
        });

        return returnValue;
    }
    updateUser(): void {
        throw new Error("Method not implemented.");
    }
    deleteUser(): void {
        throw new Error("Method not implemented.");
    }
}