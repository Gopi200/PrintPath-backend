import { pool } from "../../util/database";
import { RowDataPacket } from "mysql2";
import { AdminLoginBusiness } from "../../business/model/adminlogin_business_model";
import { SingletonAdminLogin } from "../../util/adminlogin_factory_singleton";
import { AdminLoginData } from "../../util/json_objects";



export class AdminLoginDataModel {


    constructor() {
    }

    public async CheckAdminLoginByUser(username: string, password: string): Promise<AdminLoginBusiness | null> {

        let returnValue: AdminLoginBusiness | null = null;

        try {
            const [results, _field] = await pool.promise().execute<RowDataPacket[]>(`SELECT User.username, User.email, User.UserRole_name, Password.password FROM User JOIN Password ON User.email = Password.User_email WHERE User.username = ? AND Password.password = ?;`, [username, password]);
            console.log("Direct db query result in data model:", results);
            returnValue = SingletonAdminLogin.initializer().returnAdminLogin(results[0] as AdminLoginData);
        } catch (error) {
            console.log(error);
        }
        console.log("Data model return value:", returnValue);
        return returnValue;
    }

}
