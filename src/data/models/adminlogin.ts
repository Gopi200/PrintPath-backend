import { pool } from "../../util/database";
import { RowDataPacket } from "mysql2";
import { AdminLoginbusinessModel } from "../../business/model/adminlogin";
import { SingletonAdminLogin } from "../../util/singletonadmin";
import { Bar } from "./bar";
import { AdminLoginData } from "../../util/JSONObjects";

export namespace mysqlData {

    export class AdminLogin {


        constructor() {
        }

        public async CheckAdminLoginByUser(username: string, password: string): Promise<AdminLoginbusinessModel.AdminLogin | null> {

            let returnValue: AdminLoginbusinessModel.AdminLogin | null = null;

            try {
                const [results, _field] = await pool.promise().execute<RowDataPacket[]>(`SELECT user.username, user.email, user.role, password.Password FROM user JOIN password ON user.Email = password.UserEmail WHERE user.Username = ? AND password.Password = ?;`, [username, password]);
                console.log("Direct db query result in data model:", results);
                returnValue = SingletonAdminLogin.initializer().returnAdminLogin(results[0] as AdminLoginData);
            } catch (error) {
                console.log(error);
            }
            console.log("Data model return value:", returnValue);
            return returnValue;
        }


        // public async getFoos(): Promise<businessmodel.Foo[] | null> {

        //     let returnValueArray: businessmodel.Foo[] | null = null;

        //     try {
        //         const [results, _field] = await pool.promise().execute<RowDataPacket[]>
        //             ("SELECT * FROM `Foo`");
        //         returnValueArray = SingletonFoo.initializer().createFoos(results as FooData[]);
        //     } catch (error) {

        //     }
        //     return returnValueArray;
        // }
    }
}