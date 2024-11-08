import { AdminLoginbusinessModel } from "../business/model/adminlogin";
import { AdminLoginData } from "./JSONObjects";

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

    public returnAdminLogin(AdminLoginDatabaseRow: AdminLoginData): AdminLoginbusinessModel.AdminLogin {
        let returnValue: AdminLoginbusinessModel.AdminLogin = new AdminLoginbusinessModel.AdminLogin(AdminLoginDatabaseRow.username, AdminLoginDatabaseRow.email, AdminLoginDatabaseRow.role);
        return returnValue;
    }
}