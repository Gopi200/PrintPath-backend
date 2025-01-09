import { AdminLoginBusiness } from "../../business/model/adminlogin_business_model";
import { AdminLoginDataModel } from "../model/adminlogin_data_model";
import { crudInterface } from "./crudInterface";

export class MysqlCrudInterface implements crudInterface {

    private AdminLoginDataModel!: AdminLoginDataModel;

    public constructor() {
        // Define the data model
        this.AdminLoginDataModel = new AdminLoginDataModel();

    }

    // function sends request to business model then business model sends request to data model.
    async readAdminLogin(username: string, password: string): Promise<AdminLoginBusiness | null> {
        let returnValue: AdminLoginBusiness | null = null;
        returnValue = await this.AdminLoginDataModel.CheckAdminLoginByUser(username, password).then((result: AdminLoginBusiness | null) => {
            console.log("mysqlinterface result:", result);
            return result;
        });
        console.log("mysqlinterface returnValue:", returnValue);
        return returnValue;
    }




}