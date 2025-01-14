import * as jwt from 'jsonwebtoken';
export class UserBusinessModel {
    constructor(
        private username?: string,
        private email?: string,
        private password?: string,
        private firstName?: string,
        private lastName?: string,
        private country?: string,
        private city?: string,
        private street?: string,
        private shippingHouseNumber?: string,
        private shippingPostalCode?: string,
        private billingHouseNumber?: string,
        private billingPostalCode?: string,
    ) { }

    public getUsername(): string | undefined {
        return this.username
    }

    public getEmail(): string | undefined {
        return this.email;
    }

    public getSaltedAndHashedPassword(): string | undefined {
        return this.password
    }

    public getAuthToken(): string | undefined {
        return jwt.sign(this.email!, process.env.AuthPrivateKey!);
    }
}