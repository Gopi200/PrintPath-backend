import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import * as crypto from 'crypto';
import { UserCrudInterface } from "../../data/interface/crud_interface";
import { UserData } from "../../util/json_objects";
import { UserBusinessModel } from "../model/user";
import { IncomingHttpHeaders } from 'http';

export class UserService {
    private userBusinessModels: Array<UserBusinessModel>;

    public constructor(private userCrud: UserCrudInterface) {
        this.userBusinessModels = [];
    }

    /**
     * Caches UserBusinessModels to be able to have authTokens.
     * @param userBusinessModel The UserBusinessModel representation of a user to be cached.
     */
    private cacheUserBusinessModel(userBusinessModel: UserBusinessModel): void {
        this.userBusinessModels.push(userBusinessModel);
    }

    private checkIsUserCached(userBusinessModel: UserBusinessModel): boolean {
        for (let i = 0; i < this.userBusinessModels.length; i++) {
            if (this.userBusinessModels[i] == userBusinessModel) {
                return true;
            }
        }

        return false;
    }

    /**
     * Checks if the UserData meets requirements.
     * @param userData UserData gotten from a request.
     * @returns Returns the UserBusinessModel of the user if creation is succesful, otherwise returns null.
     */
    public async createUser(userData: UserData): Promise<UserBusinessModel | null> {
        // Usernames shouldn't have special character like '@' and passwords should at least be 8 characters long.
        if (userData.username.match(/\W/g) || userData.password.length < 8) {
            return null;
        }

        const userBusinessModel: UserBusinessModel | null =
            await this.userCrud.createUser(userData).then((userBusinessModel: UserBusinessModel | null) => {
                return userBusinessModel;
            });

        if (userBusinessModel != null) {
            this.cacheUserBusinessModel(userBusinessModel);
        }

        return userBusinessModel;
    }

    /**
     * 
     * @param requestHeaders Headers of the HTTP request. This is usually req.headers.
     * @returns Returns the email corresponding to the authToken gotten from the authorization header or null if there is no corresponding email.
     */
    public checkAuthorization(requestHeaders: IncomingHttpHeaders) {
        // requestHeaders.authorization cannot be undefined as that is being checked in the UserController.
        const authorization: string | jwt.JwtPayload = jwt.verify(requestHeaders.authorization!, process.env.AuthPrivateKey!);

        for (let i = 0; i < this.userBusinessModels.length; i++) {
            if (this.userBusinessModels[i].getEmail() == authorization as string) {
                return this.userBusinessModels[i].getEmail()!;
            }
        }

        return null;
    }

    /**
     * 
     * @param userData 
     * @returns Returns the userBusinessModel if the credentials are correct, otherwise returns null.
     */
    public async checkUserCredentials(userData: UserData): Promise<UserBusinessModel | null> {
        let userBusinessModel: UserBusinessModel | null =
            await this.userCrud.readUser(userData).then((userCredentials: UserBusinessModel | null) => {
                return userCredentials;
            });

        if (userBusinessModel != null) {
            if (bcrypt.compareSync(userData.password, userBusinessModel!.getSaltedAndHashedPassword()!)) {
                if (!this.checkIsUserCached(userBusinessModel)) {
                    this.cacheUserBusinessModel(userBusinessModel!);
                }
            } else {
                return null;
            }
        }

        return userBusinessModel;
    }
}