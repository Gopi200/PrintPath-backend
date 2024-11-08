import { businessmodel } from "../../business/model/foo";
import { AdminLoginbusinessModel } from "../../business/model/adminlogin";

export interface crudInterface {
    readAdminLogin(username: string, password: string): Promise<AdminLoginbusinessModel.AdminLogin | null>;
}