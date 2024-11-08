import { crudInterface } from "../../data/Interface/crudInterface";
import { AdminLoginbusinessModel } from "../model/adminlogin";

export namespace AdminLoginbusiness {

    export class AdminLogin {


        public constructor(private mysqlCrudInterface: crudInterface) {

        }

        public async GetAdminloginByUser(username: string, password: string): Promise<AdminLoginbusinessModel.AdminLogin | null> {
            let result: AdminLoginbusinessModel.AdminLogin | null =
                await this.mysqlCrudInterface.readAdminLogin(username, password).then((adminlogin: AdminLoginbusinessModel.AdminLogin | null) => {
                    console.log("Busnisses service result:", adminlogin);
                    return adminlogin;
                });
            console.log("Busnisses service result:", result);
            return result;
        }

        /**
         * Function for getting Foo object by id
         * @param id, string is Id of Foo object
         * @returns null if no Foo is found else Foo (business model) object.
         */

    }
}