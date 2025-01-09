import * as express from 'express';
import { UserCredentialsBusinessModel } from '../business/model/user_credentials_business_model';
import { RegisterService } from "../business/service/register_service"
import { UserNameBusinessModel } from '../business/model/user_name_business_model';

export class RegisterController {
    public constructor(private registerService: RegisterService) {

    }

    public async createUser(req: express.Request, res: express.Response): Promise<void> {
        // TODO: You can make a class out of the request body.
        // TODO: Here you can catch errors that happened in the lower function calls. Based on the catched error message, we can decide what to give to the client.

        let userCredentials: UserNameBusinessModel | null = await this.registerService.createUser(req.body.username, req.body.password, req.body.email, req.body.firstName, req.body.lastName, req.body.country, req.body.street, req.body.houseNumber, req.body.city, req.body.postalCode);
        if (userCredentials == null) {
            res.statusCode = 404;
        } else {
            console.log(JSON.stringify(userCredentials));
            res.status(201).json(
                userCredentials
            );
        }
    }
}