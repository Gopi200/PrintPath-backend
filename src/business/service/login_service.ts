import { UserCrudInterface } from "../../data/interface/crud_interface";
import { UserBusinessModel } from "../model/user_business_model";

export class LoginService {
    public constructor(private userCrud: UserCrudInterface) {
    }

    public async getUserPassword(user: string): Promise<UserBusinessModel | null> {
        let returnValue: UserBusinessModel | null =
            await this.userCrud.readUser(user).then((userCredentials: UserBusinessModel | null) => {
                return userCredentials;
            });

        return returnValue;
    }
}