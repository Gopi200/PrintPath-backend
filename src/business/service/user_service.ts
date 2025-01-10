import { UserCrudInterface } from "../../data/interface/crud_interface";
import { UserBusinessModel } from "../model/user_business_model";

export class UserService {
    public constructor(private userCrud: UserCrudInterface) {
    }

    public async createUser(username: string, password: string, email: string, firstName: string, lastName: string, country: string, street: string, houseNumber: string, city: string, postalCode: string): Promise<boolean> {
        // TODO: You can put email/password or other data requirements here.

        let returnValue: boolean =
            await this.userCrud.createUser(username, password, email, firstName, lastName, country, street, houseNumber, city, postalCode).then((succes: boolean) => {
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