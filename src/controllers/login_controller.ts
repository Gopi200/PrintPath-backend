import * as express from 'express';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { UserBusinessModel } from '../business/model/user_business_model';
import { LoginService } from '../business/service/login_service';
import { UserCrud } from '../data/interface/user_crud';
import { UserCrudInterface } from '../data/interface/crud_interface';

export class LoginController {
    static obj: LoginController | null;

    private constructor(private loginService: LoginService) {
    }

    public static initializer(): LoginController {
        if (LoginController.obj == null) {
            const loginCrud: UserCrudInterface = new UserCrud();
            const loginService: LoginService = new LoginService(loginCrud);
            const loginController: LoginController = new LoginController(loginService);
            LoginController.obj = loginController;
        }
        return LoginController.obj;
    }


    public async checkUserCredentials(req: express.Request, res: express.Response): Promise<void> {
        // req.body.user can be either the username or user email.
        let userCredentials: UserBusinessModel | null = await this.loginService.getUserPassword(req.body.user);

        // TODO: Cleanup function.
        if (userCredentials == null) {
            res.status(404).send("User not found.");
        } else {
            let saltedAndHashedPassword = userCredentials.getSaltedAndHashedPassword()
            if (saltedAndHashedPassword) {
                // let salt = bcrypt.getSalt(saltedAndHashedPassword);
                // console.log(saltedAndHashedPassword);
                // console.log(salt);
                if (bcrypt.compareSync(req.body.password, saltedAndHashedPassword)) {
                    console.log(JSON.stringify(userCredentials)); // TODO: Remove line.
                    // TODO: Make function and actually save it in the factorysingleton along with the UserBusinessModel.
                    const authToken = jwt.sign(userCredentials.getUsername()!, process.env.AuthPrivateKey as string); // TODO: Check for remember me.

                    if (RegExp(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,5})+$/, 'g').exec(req.body.user)) {
                        res.status(201).json({ "authToken": authToken, "username": userCredentials.getUsername() }); // TODO: Check for the best HTTP code.
                    } else {
                        res.status(201).json({ "authToken": authToken, "email": userCredentials.getEmail() }); // TODO: Check for the best HTTP code.
                    }
                } else {
                    res.status(404).send("Password is incorrect."); // TODO: Check for the best HTTP code.
                }
            }
        }
    }
}