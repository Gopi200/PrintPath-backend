import * as express from 'express';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { UserBusinessModel } from '../business/model/user';
import { UserCrudInterface } from '../data/interface/crud_interface';
import { UserCrud } from '../data/interface/user';
import { UserService } from '../business/service/user';
import { UserController } from './user';

export class PrivateController {
    static obj: PrivateController | null;

    private constructor() {
    }

    public static initializer(): PrivateController {
        if (PrivateController.obj == null) {
            PrivateController.obj = new PrivateController();
        }
        return PrivateController.obj;
    }

    public async getPrivateResource(req: express.Request, res: express.Response): Promise<void> {
        if (await UserController.initializer().checkAuthorization(req.headers)) {
            res.status(200).json(JSON.stringify({ "Private": "Hello World!" })); // TODO: Check for the best HTTP code.
        } else {
            res.status(401).send("Unauthorized.")
        }
    }
}