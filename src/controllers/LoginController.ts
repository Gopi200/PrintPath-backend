import * as express from 'express';
import { businessmodel } from '../business/model/UserCredentials';
import { business } from '../business/service/LoginService';

export class LoginController {
    public constructor(private loginService: business.LoginService) {

    }

    public async getUserCredentials(req: express.Request, res: express.Response): Promise<void> {
        // req.params.{key} does not seem to work on POST request, so I used JSON.stringify(req.body) instead, this might be subject to change.
        let userCredentials: businessmodel.UserCredentials | null = await this.loginService.getUserPassword(req.body.username);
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