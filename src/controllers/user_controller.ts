import * as express from 'express';
import * as jwt from 'jsonwebtoken';
import { UserBusinessModel } from '../business/model/user_business_model';
import { UserService } from '../business/service/user_business_service';
import { IncomingHttpHeaders } from 'http';
import { UserData } from '../util/json_objects'
import { UserCrud } from '../data/interface/user_data_interface';
import { UserCrudInterface } from '../data/interface/crud_interface';

/**
 * Used to be able to interface with the data of users.
 * @author Dewin van Zaanen
 */
export class UserController {
    static obj: UserController | null;

    private constructor(private userService: UserService) { }

    /**
     * Used to be able to interface with UserController.
     * @param userService The UserService that UserController will use to pass down data for incoming requests. If the parameter is not defined then UserController will use a standard UserService.
     * @returns Returns the only instance of class UserController.
     * @author Dewin van Zaanen
     */
    public static initializer(userService?: UserService): UserController {
        if (UserController.obj != null) {
            return UserController.obj;
        }

        if (userService == undefined) {
            const userCrud: UserCrudInterface = new UserCrud();
            userService = new UserService(userCrud);
        }

        const userController: UserController = new UserController(userService);
        UserController.obj = userController;
        return UserController.obj;
    }

    /**
     * Checks if the authorization header which contains the authToken is cached.
     * @param requestHeaders Headers of the HTTP request. This is usually req.headers.
     * @returns Returns the email corresponding to the authToken gotten from the authorization header or null if there is no corresponding email.
     * @author Dewin van Zaanen
     */
    public checkAuthorization(requestHeaders: IncomingHttpHeaders): string | null {
        if (requestHeaders.authorization == undefined) {
            return null;
        }

        const userBusinessModel: UserBusinessModel | null = this.userService.checkAuthorization(requestHeaders);
        if (userBusinessModel != null) {
            return userBusinessModel!.getEmail()!;
        } else {
            return null;
        }
    }

    /**
     * Creates a user with the data give in the request body. Sends back an authToken if it's succesful, otherwise it returns status code 400.
     * @param req HTTP request being sent by the client.
     * @param res HTTP request to be sent by the server.
     * @author Dewin van Zaanen
     */
    public async createUser(req: express.Request, res: express.Response): Promise<void> {
        try {
            const userBusinessModel: UserBusinessModel | null = await this.userService.createUser(req.body as UserData);
            if (userBusinessModel != null) {
                res.status(201).json({ "authToken": jwt.sign(userBusinessModel.getEmail()!, userBusinessModel.getAuthToken()!) });
            } else {
                // If an error occurs in SQL query or the userData doesn't meet the requirements in UserService then userBusinessModel will be null.
                // We can assume that the error is caused by one of the necessary items in UserData not being defined.
                res.status(400).send();
            }
        } catch (error) {
            console.log(error);
            res.status(500).send();
        }
    }

    /**
     * Checks if the user credentials given in the request body correspond to a user and returns an authToken if so with supplementary data.
     * @param req HTTP request being sent by the client.
     * @param res HTTP request to be sent by the server.
     * @author Dewin van Zaanen
     */
    public async checkUserCredentials(req: express.Request, res: express.Response): Promise<void> {
        try {
            if (req.body.username != undefined || req.body.email != undefined) {
                if (req.body.password != undefined) {
                    const userData: UserData = req.body as UserData;
                    let userBusinessModel: UserBusinessModel | null = await this.userService.checkUserCredentials(userData);

                    if (userBusinessModel != null) {
                        if (userData.email != undefined) {
                            res.status(200).json({ "authToken": jwt.sign(userBusinessModel.getEmail()!, userBusinessModel.getAuthToken()!), "username": userBusinessModel.getUsername() });
                        } else {
                            res.status(200).json({ "authToken": jwt.sign(userBusinessModel.getEmail()!, userBusinessModel.getAuthToken()!), "email": userBusinessModel.getEmail() });
                        }
                    } else {
                        res.status(401).send("Incorrect Credentials");
                    }
                } else {
                    res.status(400).send();
                }

            } else {
                res.status(400).send();
            }

        } catch (error) {
            console.log(error);
            res.status(500).send();
        }
    }

    public async checkAdminUserCredentials(req: express.Request): Promise<UserBusinessModel | null> {
        return await this.userService.checkUserCredentials(req.body as UserData);
    }
}