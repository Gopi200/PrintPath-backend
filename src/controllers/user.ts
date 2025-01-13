import * as express from 'express';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { UserBusinessModel } from '../business/model/user';
import { UserCrudInterface } from '../data/interface/crud_interface';
import { UserCrud } from '../data/interface/user';
import { UserService } from '../business/service/user';
import { IncomingHttpHeaders } from 'http';
import { LoggedInUser, UserData } from '../util/json_objects'

export class UserController {
    static obj: UserController | null;
    private loggedInUsers: Array<LoggedInUser>;

    private constructor(private userService: UserService) {
        this.loggedInUsers = [];
    }

    public static initializer(userService?: UserService): UserController {
        if (UserController.obj != null) {
            return UserController.obj;
        } else if (userService) {
            const userController: UserController = new UserController(userService);
            UserController.obj = userController;
            return UserController.obj;
        } else {
            throw Error("UserService is undefined, please pass in a UserService if UserController.obj is undefined.");
        }
    }

    public checkAuthorization(requestHeaders: IncomingHttpHeaders): boolean {
        if (requestHeaders.authorization == undefined) {
            return false;
        }
        for (let i = 0; i < this.loggedInUsers.length; i++) {
            if (this.loggedInUsers[i].authorizationToken as string == requestHeaders.authorization!) {
                return true;
            }
        }
        return false;
    }

    public async createUser(req: express.Request, res: express.Response): Promise<void> {
        // TODO: Here you can catch errors that happened in the lower function calls. Based on the catched error message, we can decide what to give to the client.

        let succes: boolean = await this.userService.createUser(req.body as UserData);
        if (succes) {
            // TODO: Currently copied from logincontroller.
            // TODO: Make function and actually save it in the factorysingleton along with the UserBusinessModel.
            const authorizationToken: string = jwt.sign(req.body.username as string, process.env.AuthPrivateKey as string); // TODO: Check for remember me.
            const email: string = req.body.email!;
            this.loggedInUsers.push({ authorizationToken, email });

            // TODO: Why are we sending this back and not just grabbing it from the frontend?
            res.status(201).json(JSON.stringify({ "authToken": authorizationToken, "email": req.body.email })); // TODO: Check for the best HTTP code.
        } else {
            res.status(400).send("Can't create user.")
        }
    }

    public async checkUserCredentials(req: express.Request, res: express.Response): Promise<void> {
        // req.body.user can be either the username or user email.
        let userCredentials: UserBusinessModel | null = await this.userService.getUserPassword(req.body.user);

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
                    // TODO: Change name of authToken on frontend to autherizationToken.
                    const authorizationToken = jwt.sign(userCredentials.getUsername()!, process.env.AuthPrivateKey as string); // TODO: Check for remember me.
                    this.loggedInUsers.push({ authorizationToken, email: userCredentials.getEmail()! });
                    console.log(`AuthToken: ${authorizationToken}`);

                    if (RegExp(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,5})+$/, 'g').exec(req.body.user)) {
                        res.status(201).json({ "authToken": authorizationToken, "username": userCredentials.getUsername() }); // TODO: Check for the best HTTP code.
                    } else {
                        res.status(201).json({ "authToken": authorizationToken, "email": userCredentials.getEmail() }); // TODO: Check for the best HTTP code.
                    }
                } else {
                    res.status(404).send("Password is incorrect."); // TODO: Check for the best HTTP code.
                }
            }
        }
    }
}