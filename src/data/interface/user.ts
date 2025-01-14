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

    /**
     * Passes the UserData to the UserDataModel.
     * @param userData UserData gotten from a request.
     * @returns Returns the UserBusinessModel of the user if creation is succesful, otherwise returns null.
     */
    async createUser(userData: UserData): Promise<UserBusinessModel | null> {
        const userBusinessModel: UserBusinessModel | null = await this.userDataModel.createUser(userData).then((userBusinessModel: UserBusinessModel | null) => {
            return userBusinessModel;
        });

        return userBusinessModel;
    }

    async readUser(userData: UserData): Promise<UserBusinessModel | null> {
        let userBusinessModel: UserBusinessModel | null = null;

        userBusinessModel = await this.userDataModel.getUserPassword(userData).then((userCredentials: UserBusinessModel | null) => {
            return userCredentials;
        });

        return userBusinessModel;
    }
    updateUser(): void {
        throw new Error("Method not implemented.");
    }
    deleteUser(): void {
        throw new Error("Method not implemented.");
    }
}