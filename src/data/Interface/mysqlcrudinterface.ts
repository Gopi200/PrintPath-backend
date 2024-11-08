import { AdminLoginbusinessModel } from "../../business/model/adminlogin";
import { mysqlData } from "../models/adminlogin";
import { crudInterface } from "./crudInterface";

export class MysqlCrudInterface implements crudInterface {

    private adminlogin!: mysqlData.AdminLogin;

    public constructor() {
        this.adminlogin = new mysqlData.AdminLogin();

    }
    async readAdminLogin(username: string, password: string): Promise<AdminLoginbusinessModel.AdminLogin | null> {
        let returnValue: AdminLoginbusinessModel.AdminLogin | null = null;
        returnValue = await this.adminlogin.CheckAdminLoginByUser(username, password).then((result: AdminLoginbusinessModel.AdminLogin | null) => {
            console.log("mysqlinterface result:", result);
            return result;
        });
        console.log("mysqlinterface returnValue:", returnValue);
        return returnValue;
    }

    /**
     * 
     * @param id 
     * @returns 
     */
    // public async readFoo(id:string):Promise<businessmodel.Foo | null> {
    //     let returnValue:businessmodel.Foo | null = null;
    //     returnValue = await this.foo.getFooById(id).then((result:businessmodel.Foo | null)=>{
    //         return result;
    //     });
    //     return returnValue;


}