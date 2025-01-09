import { businessmodel } from "../../business/model/Foo";
import { UserBusinessModel } from "../../business/model/user_business_model";
import { CountryNameBusinessModel } from "../../business/model/country_name_business_model";

export interface crudInterface {
    createFoo(): string;
    readFoo(id: string): Promise<businessmodel.Foo | null>;
    updateFoo(): void;
    deleteFoo(): void;
}

export interface UserCrudInterface {
    createUser(username: string, password: string, email: string, firstName: string, lastName: string, country: string, street: string, houseNumber: string, city: string, postalCode: string): Promise<boolean>;
    readUser(user: string): Promise<UserBusinessModel | null>
    updateUser(): void;
    deleteUser(): void;
}

export interface CountriesCrudInterface {
    createCountries(): void;
    readCountries(): Promise<CountryNameBusinessModel[] | null>;
    updateCountries(): void;
    deleteCountries(): void;
}