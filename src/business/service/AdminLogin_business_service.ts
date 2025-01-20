import { AdminCrudInterface } from "../../data/interface/crud_interface";
import { AdminLoginBusiness } from "../model/adminlogin_business_model";



export class AdminLoginService {


    public constructor(private mysqlCrudInterface: AdminCrudInterface) { }

    // Check adminlogin by user
    public async GetAdminloginByUser(username: string, password: string): Promise<AdminLoginBusiness | null> {
        let result: AdminLoginBusiness | null =
            // send to business model
            await this.mysqlCrudInterface.readAdminLogin(username, password).then((adminlogin: AdminLoginBusiness | null) => {
                return adminlogin;
            });
        return result;
    }

    /**
     * Function for getting Foo object by id
     * @param id, string is Id of Foo object
     * @returns null if no Foo is found else Foo (business model) object.
     */

}
