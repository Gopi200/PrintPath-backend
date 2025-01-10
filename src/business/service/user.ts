import { UserCrudInterface } from "../../data/interface/crud_interface";
import { UserData } from "../../util/json_objects";
import { UserBusinessModel } from "../model/user";

export class UserService {
    public constructor(private userCrud: UserCrudInterface) {
    }

    public async createUser(userData: UserData): Promise<boolean> {
        // TODO: You can put email/password or other data requirements here.

        let returnValue: boolean =
            await this.userCrud.createUser(userData).then((succes: boolean) => {
                return succes;
            });

        return returnValue;
    }

    public async getUserPassword(user: string): Promise<UserBusinessModel | null> {
        let returnValue: UserBusinessModel | null =
            await this.userCrud.readUser(user).then((userCredentials: UserBusinessModel | null) => {
                return userCredentials;
            });

        return returnValue;
    }
}