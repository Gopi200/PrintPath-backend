import { UserBusinessModel } from "../../business/model/user";
import { UserData } from "../../util/json_objects";
import { UserDataModel } from "../model/user";
import { UserCrudInterface } from "./crud_interface";

// export class LoginDataModelCRUD implements crudInterface {
export class UserCrud implements UserCrudInterface {
    private userDataModel: UserDataModel;

    public constructor() {
        this.userDataModel = new UserDataModel();
    }

    async createUser(userData: UserData): Promise<boolean> {
        const succes: boolean = await this.userDataModel.createUser(userData);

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