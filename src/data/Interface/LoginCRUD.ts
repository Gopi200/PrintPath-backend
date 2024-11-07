import { businessmodel } from "../../business/model/UserCredentials";
import { mysqlData } from "../models/Login";
import { crudInterface } from "./crudInterface";

// export class LoginCRUD implements crudInterface {
export class LoginCRUD {
    private login!: mysqlData.Login;
    
    public constructor() {
        this.login = new mysqlData.Login();
    }

    createFoo(): string {
        throw new Error("Method not implemented.");
    }
    public async readLogin(user: string): Promise<businessmodel.UserCredentials | null> {
        let returnValue: businessmodel.UserCredentials | null = null;
        returnValue = await this.login.getUserPassword(user).then((userCredentials: businessmodel.UserCredentials | null) => {
            return userCredentials;
        });
        return returnValue;
    }
    updateFoo(): void {
        throw new Error("Method not implemented.");
    }
    deleteFoo(): void {
        throw new Error("Method not implemented.");
    }
    
}