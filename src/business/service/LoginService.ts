import { LoginCRUD } from "../../data/interface/LoginCRUD";
import { businessmodel } from "../model/UserCredentials";

export namespace business {
    export class LoginService {
        public constructor(private loginCRUD: LoginCRUD) {
        }

        public async getUserPassword(user: string):Promise<businessmodel.UserCredentials | null> {
            let returnValue: businessmodel.UserCredentials | null =
            await this.loginCRUD.readLogin(user).then((userCredentials: businessmodel.UserCredentials | null) => {
                return userCredentials;
            });

            return returnValue;
        }
    }
}