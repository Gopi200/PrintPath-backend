

export namespace AdminLoginbusinessModel {
    export class AdminLogin {
        constructor(
            private username: string,
            private email: string,
            public role: string,
        ) {
        }
    }
}