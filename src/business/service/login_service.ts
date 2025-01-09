import { UserCrudInterface } from "../../data/interface/crud_interface";
import { UserCredentialsBusinessModel } from "../model/user_credentials_business_model";

export class LoginService {
    public constructor(private userCrud: UserCrudInterface) {
    }

    public async getUserPassword(user: string): Promise<UserCredentialsBusinessModel | null> {
        let returnValue: UserCredentialsBusinessModel | null =
            await this.userCrud.readUser(user).then((userCredentials: UserCredentialsBusinessModel | null) => {
                return userCredentials;
            });

        return returnValue;
    }
}