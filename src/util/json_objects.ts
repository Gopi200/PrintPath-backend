export interface FooData {
    id: string;
    description: string;
}

export interface UserCredentailsData {
    username: string;
    email: string;
    password: string;
}

export interface CountryName {
    name: string;
}

export interface LoggedInUser {
    authorizationToken: string;
    email: string;
}