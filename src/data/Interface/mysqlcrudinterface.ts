import { AdminLoginbusiness } from "../../business/model/adminlogin";
import { mysqlData } from "../models/adminlogin";
import { crudInterface } from "./crudInterface";

export class MysqlCrudInterface implements crudInterface {

    private adminlogin!: mysqlData.AdminLogin;

    public constructor() {
        this.adminlogin = new mysqlData.AdminLogin();

    }
    async readAdminLogin(id: string): Promise<AdminLoginbusiness.AdminLogin | null> {
        let returnValue: AdminLoginbusiness.AdminLogin | null = null;
        returnValue = await this.readAdminLogin(username, password).getFooById(id).then((result: AdminLoginbusiness.AdminLogin | null) => {
            return result;
        });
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