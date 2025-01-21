import { UserBusinessModel } from "../../business/model/user_business_model";
import { UserData } from "../../util/json_objects";
import { UserDataModel } from "../model/user_data_model";
import { UserCrudInterface } from "./crud_interface";

/**
 * Used to interface with the UserDataModel.
 * @author Dewin van Zaanen
 */
export class UserCrud implements UserCrudInterface {
    private userDataModel: UserDataModel;

    public constructor() {
        this.userDataModel = new UserDataModel();
    }

    /**
     * Passes the UserData to the UserDataModel.
     * @param userData UserData gotten from a request.
     * @returns Returns the UserBusinessModel of the user if creation is succesful, otherwise returns null.
     * @author Dewin van Zaanen
     */
    async createUser(userData: UserData): Promise<UserBusinessModel | null> {
        const userBusinessModel: UserBusinessModel | null = await this.userDataModel.createUser(userData).then((userBusinessModel: UserBusinessModel | null) => {
            return userBusinessModel;
        });

        return userBusinessModel;
    }

    /**
     * Passes the UserData to the UserDataModel.
     * @param userData UserData gotten from a request.
     * @returns Returns the UserBusinessModel of the user if the user is found, otherwise returns null.
     * @author Dewin van Zaanen
     */
    async readUser(userData: UserData): Promise<UserBusinessModel | null> {
        let userBusinessModel: UserBusinessModel | null = null;

        userBusinessModel = await this.userDataModel.getUserBusinessModel(userData).then((userCredentials: UserBusinessModel | null) => {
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