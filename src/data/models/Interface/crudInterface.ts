import { AdminLoginBusiness } from "../../../business/model/adminlogin_business_model";

export interface crudInterface {
    readAdminLogin(username: string, password: string): Promise<AdminLoginBusiness | null>;

}