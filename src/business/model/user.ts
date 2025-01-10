export class UserBusinessModel {
    constructor(private username?: string, private email?: string, private password?: string) { }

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