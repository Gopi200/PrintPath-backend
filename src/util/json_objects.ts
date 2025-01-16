export interface FooData {
    id: string;
    description: string;
}

export interface UserData {
    username: string,
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    description: string,
    profilePicturePath: string,
    UserRole_name: string,
    shippingHouseNumber: string,
    shippingPostalCode: string,
    billingHouseNumber: string,
    billingPostalCode: string,
    country: string,
    city: string,
    street: string
}

export interface CountryName {
    name: string;
}

export interface ContactPrefillData {
    name: string;
    email: string;
}