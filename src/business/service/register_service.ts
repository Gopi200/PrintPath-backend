import { UserCrudInterface } from "../../data/interface/crud_interface";
import { UserNameBusinessModel } from "../model/user_name_business_model";

export class RegisterService {
    public constructor(private userCrud: UserCrudInterface) {
    }

    public async createUser(username: string, password: string, email: string, firstName: string, lastName: string, country: string, street: string, houseNumber: string, city: string, postalCode: string): Promise<UserNameBusinessModel | null> {
        // TODO: You can put email/password or other data requirements here.

        let returnValue: UserNameBusinessModel | null =
            await this.userCrud.createUser(username, password, email, firstName, lastName, country, street, houseNumber, city, postalCode).then((userCredentials: UserNameBusinessModel | null) => {
                return userCredentials;
            });

        return returnValue;
    }
}