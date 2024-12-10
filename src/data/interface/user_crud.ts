import { UserCredentialsBusinessModel } from "../../business/model/user_credentials_business_model";
import { UserDataModel } from "../model/user_data_model";
import { UserCrudInterface } from "./crudInterface";

// export class LoginDataModelCRUD implements crudInterface {
export class UserCrud implements UserCrudInterface {
    private userDataModel!: UserDataModel;

    public constructor() {
        this.userDataModel = new UserDataModel();
    }
    createUser(): void {
        throw new Error("Method not implemented.");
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