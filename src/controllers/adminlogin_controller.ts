import * as express from 'express';
import * as jwt from 'jsonwebtoken';
import { UserController } from './user_controller';
import { UserBusinessModel } from '../business/model/user_business_model';


export class AdminLoginController {
    public constructor() { }

    /**
 * @author Bart Nieman
 */
    public async getAdminLoginByUserController(req: express.Request, res: express.Response): Promise<void> {
        try {
            if (req.body.username != undefined && req.body.password != undefined) {
                const userBusinessModel: UserBusinessModel | null = await UserController.initializer().checkAdminUserCredentials(req);
                if (userBusinessModel != undefined) {
                    if (userBusinessModel.getRole() == "ADMIN") {
                        res.status(200).json({ "authToken": jwt.sign(userBusinessModel.getEmail()!, userBusinessModel.getAuthToken()!), "email": userBusinessModel.getEmail()! });
                    } else {
                        res.sendStatus(401);
                    }
                } else {
                    res.sendStatus(404);
                }
            } else {
                res.sendStatus(400);
            }
        } catch (error) {
            console.log(error);
            res.sendStatus(500);
        }
    }
}