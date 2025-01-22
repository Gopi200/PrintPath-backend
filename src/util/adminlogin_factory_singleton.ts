import { AdminLoginBusiness } from "../business/model/adminlogin_business_model";
import { AdminLoginData } from "./json_objects";
/**
 * @author Bart Nieman
 */
export class SingletonAdminLogin {

    private static obj: SingletonAdminLogin | null = null;

    private constructor() {
    }

    public static initializer(): SingletonAdminLogin {
        if (SingletonAdminLogin.obj == null) {
            SingletonAdminLogin.obj = new SingletonAdminLogin();
        }
        return SingletonAdminLogin.obj;
    }

    public returnAdminLogin(AdminLoginDatabaseRow: AdminLoginData): AdminLoginBusiness {
        let returnValue: AdminLoginBusiness = new AdminLoginBusiness(AdminLoginDatabaseRow.username, AdminLoginDatabaseRow.email, AdminLoginDatabaseRow.UserRole_name);
        return returnValue;
    }
}