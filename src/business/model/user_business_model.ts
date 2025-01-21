import * as jwt from 'jsonwebtoken';
import * as bcrypt from 'bcryptjs';

/**
 * Used to cache data about users and retrieve the data without to fetch it form the database.
 * @author Dewin van Zaanen
 */
export class UserBusinessModel {
    constructor(
        private username?: string,
        private email?: string,
        private password?: string,
        private firstName?: string,
        private lastName?: string,
        private description?: string,
        private profilePicturePath?: string,
        private UserRole_name?: string,
        private shippingHouseNumber?: string,
        private shippingPostalCode?: string,
        private billingHouseNumber?: string,
        private billingPostalCode?: string,
        private country?: string,
        private city?: string,
        private street?: string,
        private authToken?: string
    ) { }

    /**
     * Gets the username of this UserBusinessModel.
     * @returns Returns the username of this UserBusinessModel.
     * @author Dewin van Zaanen
     */
    public getUsername(): string | undefined {
        return this.username;
    }

    /**
     * Gets the email of this UserBusinessModel.
     * @returns Returns the username of this UserBusinessModel.
     * @author Dewin van Zaanen
     */
    public getEmail(): string | undefined {
        return this.email;
    }

    /**
     * Gets the salted and hashed password of this UserBusinessModel.
     * @returns Returns the salted and hashed password of this UserBusinessModel.
     * @author Dewin van Zaanen
     */
    public getSaltedAndHashedPassword(): string | undefined {
        return this.password
    }

    /**
     * Gets the UserRole_name of this UserBusinessModel
     * @returns Returns the UserRole_name of this UserBusinessModel.
     * @author Dewin van Zaanen
     */
    public getRole(): string | undefined {
        return this.UserRole_name;
    }

    /**
     * Generates a stinrgo f random characters.
     * @param length The length of the random string.
     * @returns Returns a string of random characters.
     * @author Dewin van Zaanen
     * @link https://sentry.io/answers/generate-random-string-characters-in-javascript/
     */
    private createRandomString(length: number): string {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        let result = "";
        const randomArray = new Uint8Array(length);
        crypto.getRandomValues(randomArray);
        randomArray.forEach((number) => {
            result += chars[number % chars.length];
        });

        return result;
    }

    /**
     * 
     * @returns Returns the username of this UserBusinessModel.
     * @author Dewin van Zaanen
     */
    public getAuthToken(): string | undefined {
        if (this.authToken == undefined) {
            this.authToken = this.createRandomString(20);
        }
        return jwt.sign(this.email!, this.authToken);
    }
}