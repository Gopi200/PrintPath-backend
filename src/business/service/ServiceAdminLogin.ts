import { crudInterface } from "../../data/Interface/crudInterface";
import { businessmodel } from "../model/adminlogin";

export namespace AdminLoginbusiness {

    export class AdminLogin {


        public constructor(private mysqlCrudInterface: crudInterface) {

        }

        public async getFooById(id: string): Promise<businessmodel.AdminLogin | null> {
            let result: businessmodel.AdminLogin | null =
                await this.mysqlCrudInterface.readFoo(id).then((adminlogin: businessmodel.AdminLogin | null) => {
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
}