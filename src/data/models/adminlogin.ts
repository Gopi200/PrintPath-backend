import { pool } from "../../util/database";
import { RowDataPacket } from "mysql2";
import { AdminLoginbusiness } from "../../business/model/adminlogin";
import { SingletonFoo } from "../../util/singletonfoo";
import { Bar } from "./bar";
import { AdminLoginData } from "../../util/JSONObjects";

export namespace mysqlData {

    export class AdminLogin {


        constructor() {
        }

        public async CheckAdminLoginByUser(username: string, password: string): Promise<AdminLoginbusiness.AdminLogin | null> {

            let returnValue: AdminLoginbusiness.AdminLogin | null = null;

            try {
                const [results, _field] = await pool.promise().execute<RowDataPacket[]>(`SELECT user.*, password.Password FROM user JOIN password ON user.Email = password.UserEmail WHERE user.Username = ? AND password.Password = ?;`, [username, password]);
                returnValue = SingletonFoo.initializer().createFoo(results[0] as AdminLoginData);
            } catch (error) {
                console.log(error);
            }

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