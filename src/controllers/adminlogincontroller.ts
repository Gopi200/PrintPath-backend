import * as express from 'express';

import { AdminLoginbusinessModel } from '../business/model/adminlogin';
import { AdminLoginbusiness } from '../business/service/ServiceAdminLogin';


export class AdminLoginController {
    public constructor(private AdminLoginService: AdminLoginbusiness.AdminLogin) { }

    public async GetAdminloginByUser(username: string, password: string, req: express.Request, res: express.Response) {
        let adminlogin: AdminLoginbusinessModel.AdminLogin | null = await this.AdminLoginService.GetAdminloginByUser(username, password);
        if (adminlogin == null) {
            return JSON.stringify({ "error": "No user found" });
        }
        if (adminlogin.role !== "Admin") {
            return JSON.stringify({ "error": "Found user, not an admin" });
        }
        else {
            return JSON.stringify(adminlogin)
        }
    }

}
