export interface FooData {
    id: string;
    description: string;
}

export interface UserData {
    username: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    country: string;
    city: string;
    street: string;
    houseNumber: string;
    postalCode: string;
}

export interface CountryName {
    name: string;
}

export interface LoggedInUser {
    authorizationToken: string;
    email: string;
}