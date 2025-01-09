import * as express from 'express';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { UserBusinessModel } from '../business/model/user_business_model';
import { RegisterService } from "../business/service/register_service"

export class RegisterController {
    public constructor(private registerService: RegisterService) {

    }

    public async createUser(req: express.Request, res: express.Response): Promise<void> {
        // TODO: You can make a class out of the request body.
        // TODO: Here you can catch errors that happened in the lower function calls. Based on the catched error message, we can decide what to give to the client.

        // TODO: Make funtion.
        let password = bcrypt.hashSync(req.body.password, 10);
        console.log(password);

        let succes: boolean = await this.registerService.createUser(req.body.username, password, req.body.email, req.body.firstName, req.body.lastName, req.body.country, req.body.street, req.body.houseNumber, req.body.city, req.body.postalCode);
        if (succes) {
            // TODO: Currently copied from logincontroller.
            // TODO: Make function and actually save it in the factorysingleton along with the UserBusinessModel.
            const authToken = jwt.sign(req.body.username!, process.env.AuthPrivateKey as string); // TODO: Check for remember me.

            res.status(201).json(JSON.stringify({ "authToken": authToken })); // TODO: Check for the best HTTP code.
        } else {
            res.status(400).send("Can't create user.")
        }
    }
}