import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { UserCrudInterface } from "../../data/interface/crud_interface";
import { UserData } from "../../util/json_objects";
import { UserBusinessModel } from "../model/user_business_model";
import { IncomingHttpHeaders, request } from 'http';

/**
 * Used to perform checks, create data, change data and retrieve data of users.
 * @author Dewin van Zaanen
 */
export class UserService {
    private userBusinessModels: Array<UserBusinessModel>;

    public constructor(private userCrud: UserCrudInterface) {
        this.userBusinessModels = [];
    }

    /**
     * Caches UserBusinessModels to be able to have authTokens.
     * @param userBusinessModel The UserBusinessModel representation of a user to be cached.
     * @author Dewin van Zaanen
     */
    private cacheUserBusinessModel(userBusinessModel: UserBusinessModel): void {
        this.userBusinessModels.push(userBusinessModel);
    }

    /**
     * Checks if the given UserBusinessModel is present in the cache.
     * @param userBusinessModel The given UserBusinessModel.
     * @author Dewin van Zaanen
     */
    public checkIsUserCached(userBusinessModel: UserBusinessModel): boolean {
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
     * @author Dewin van Zaanen
     */
    public async createUser(userData: UserData): Promise<UserBusinessModel | null> {
        // Usernames shouldn't have special character like '@' and passwords should at least be 8 characters long.
        if (userData.username.match(/\W/g) || userData.password.replace(/ /g, "").length < 8) {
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
     * Looks up if a UserBusinessModel exist with the given email.
     * @param email The email of the user to look for.
     * @returns Returns the UserBusinessModel corresponding to the given email, returns null if no corresponding UserBusinessModel was found.
     * @author Dewin van Zaanen
     */
    public isUserCachedFromEmail(email: string): UserBusinessModel | null {
        for (let i = 0; i < this.userBusinessModels.length; i++) {
            if (this.userBusinessModels[i].getEmail() == email) {
                return this.userBusinessModels[i];
            }
        }

        return null;
    }

    /**
     * Looks up if a UserBusinessModel exist with the given username.
     * @param username The username of the user to look for.
     * @returns Returns the UserBusinessModel corresponding to the given username, returns null if no corresponding UserBusinessModel was found.
     * @author Dewin van Zaanen
     */
    public isUserCachedFromUsername(username: string): UserBusinessModel | null {
        for (let i = 0; i < this.userBusinessModels.length; i++) {
            if (this.userBusinessModels[i].getUsername() == username) {
                return this.userBusinessModels[i];
            }
        }

        return null;
    }

    /**
     * Looks up if a UserBusinessModel exist with the given authToken.
     * @param authorization The authorization header of the request.
     * @returns Returns the UserBusinessModel corresponding to given authorization, returns null if no corresponding UserBusinessModel was found.
     * @author Dewin van Zaanen
     */
    public isUserCachedFromAuthToken(authorization: string): UserBusinessModel | null {
        for (let i = 0; i < this.userBusinessModels.length; i++) {
            const authToken: string | undefined = this.userBusinessModels[i].getAuthToken();
            if (this.userBusinessModels[i].getEmail() == jwt.verify(authorization, authToken!)) {
                return this.userBusinessModels[i];
            }
        }

        return null;
    }

    /**
     * Checks if the authorization header of the request correlates to a user in cache.
     * @param requestHeaders Headers of the HTTP request. This is usually req.headers.
     * @returns Returns the UserBusinessModel corresponding to the authToken gotten from the authorization header or null if there is no UserBusinessModel.
     * @author Dewin van Zaanen
     */
    public checkAuthorization(requestHeaders: IncomingHttpHeaders): UserBusinessModel | null {
        // requestHeaders.authorization cannot be undefined as that is being checked in the UserController.
        // The jwt contains the email.
        const userBusinessModel: UserBusinessModel | null = this.isUserCachedFromAuthToken(requestHeaders.authorization!);
        let email: string | jwt.JwtPayload | null = null;

        if (userBusinessModel != null) {
            email = jwt.verify(requestHeaders.authorization!, userBusinessModel.getAuthToken()!);
        }

        return userBusinessModel;
    }

    /**
     * Checks if the UserData overlaps with a user.
     * @param userData UserData gotten from a request.
     * @returns Returns the userBusinessModel if the credentials are correct, otherwise returns null.
     * @author Dewin van Zaanen
     */
    public async checkUserCredentials(userData: UserData): Promise<UserBusinessModel | null> {
        let userBusinessModel: UserBusinessModel | null = null;

        if (userData.email != undefined) {
            userBusinessModel = this.isUserCachedFromEmail(userData.email);
        } else if (userData.username != undefined) {
            userBusinessModel = this.isUserCachedFromUsername(userData.username);
        }

        if (userBusinessModel == null) {
            userBusinessModel =
                await this.userCrud.readUser(userData).then((userCredentials: UserBusinessModel | null) => {
                    return userCredentials;
                });
        }

        if (userBusinessModel != null) {
            console.log(userData.password);
            console.log(userBusinessModel!.getSaltedAndHashedPassword()!);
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