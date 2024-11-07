import { businessmodel } from "../../business/model/foo";
import { AdminLoginbusiness } from "../../business/model/adminlogin";

export interface crudInterface {
    createFoo(): string;
    readFoo(id: string): Promise<businessmodel.Foo | null>;
    readAdminLogin(username: string, password: string): Promise<AdminLoginbusiness.AdminLogin | null>;
    updateFoo(): void;
    deleteFoo(): void;
}