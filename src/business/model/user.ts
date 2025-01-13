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
        private houseNumber?: string,
        private postalCode?: string
    ) { }

    public getUsername(): string | undefined {
        return this.username
    }

    public getSaltedAndHashedPassword(): string | undefined {
        return this.password
    }

    public getEmail(): string | undefined {
            return this.email;
        }
}