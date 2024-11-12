import * as express from 'express';

import { AdminLoginService } from '../business/service/AdminLogin_business_service';
import { Console } from 'console';
import { AdminLoginBusiness } from '../business/model/adminlogin_business_model';


export class AdminLoginController {
    public constructor(private AdminLoginService: AdminLoginService) { }

    public async getAdminLoginByUserController({ username, password, req, res }: { username: string; password: string; req: express.Request; res: express.Response; }) {
        // send data to service
        let adminlogin: AdminLoginBusiness | null = await this.AdminLoginService.GetAdminloginByUser(username, password);


        // send response to client 
        if (adminlogin && adminlogin.username === username && adminlogin.role === "Admin") {
            console.log("Login successful!");
            res.status(200).json(
                { "Reply": "Login successful!", "user": adminlogin }
            );
        }
        else {
            console.log("Invalid username or password.");
            res.status(404).json(
                { "Reply": "Acces denied" }

            );
        }
        return adminlogin;
    }

}
