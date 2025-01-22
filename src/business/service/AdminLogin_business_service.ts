import { crudInterface } from "../../data/interface/crudInterface";
import { AdminLoginBusiness } from "../model/adminlogin_business_model";



export class AdminLoginService {


    public constructor(private mysqlCrudInterface: crudInterface) { }

    /**
     * @author Bart Nieman
     */
    public async GetAdminloginByUser(username: string, password: string): Promise<AdminLoginBusiness | null> {
        let result: AdminLoginBusiness | null =
            // send to business model
            await this.mysqlCrudInterface.readAdminLogin(username, password).then((adminlogin: AdminLoginBusiness | null) => {
                return adminlogin;
            });
        return result;
    }
}
