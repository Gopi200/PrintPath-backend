

export namespace AdminLoginbusiness {
    export class AdminLogin {
        constructor(private id: string,
            private username: string,
            private password: string,
            private email: string,
            private role: string) {
        }
    }
}