import * as express from 'express';
import { UserCredentialsBusinessModel } from '../business/model/user_credentials_business_model';
import { LoginService } from '../business/service/login_service';

export class LoginController {
    public constructor(private loginService: LoginService) {

    }

    public async getUserCredentials(req: express.Request, res: express.Response): Promise<void> {
        // req.body.user can be either the username or user email.
        let userCredentials: UserCredentialsBusinessModel | null = await this.loginService.getUserPassword(req.body.user);
        if (userCredentials == null) {
            res.statusCode = 404;
        } else {
            console.log(JSON.stringify(userCredentials));
            res.status(201).json(
                JSON.stringify(userCredentials)
            );
        }
    }
}