import { UserBusinessModel } from "../../business/model/user_business_model";
import { UserDataModel } from "../model/user_data_model";
import { UserCrudInterface } from "./crud_interface";

// export class LoginDataModelCRUD implements crudInterface {
export class UserCrud implements UserCrudInterface {
    private userDataModel: UserDataModel;

    public constructor() {
        this.userDataModel = new UserDataModel();
    }

    async createUser(username: string, password: string, email: string, firstName: string, lastName: string, country: string, street: string, houseNumber: string, city: string, postalCode: string): Promise<boolean> {
        const succes: boolean = await this.userDataModel.createUser(username, password, email, firstName, lastName, country, street, houseNumber, city, postalCode);

        // TODO: User still needs to be made and stored as a businessmodel.
        return succes;
    }
    async readUser(user: string): Promise<UserBusinessModel | null> {
        let returnValue: UserBusinessModel | null = null;

        returnValue = await this.userDataModel.getUserPassword(user).then((userCredentials: UserBusinessModel | null) => {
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