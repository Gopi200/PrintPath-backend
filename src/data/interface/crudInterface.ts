import { businessmodel } from "../../business/model/Foo";
import { UserCredentialsBusinessModel } from "../../business/model/user_credentials_business_model";
import { CountryNameBusinessModel } from "../../business/model/country_name_business_model";

export interface crudInterface {
    createFoo(): string;
    readFoo(id: string): Promise<businessmodel.Foo | null>;
    updateFoo(): void;
    deleteFoo(): void;
}

export interface UserCrudInterface {
    createUser(): void;
    readUser(user: string): Promise<UserCredentialsBusinessModel | null>
    updateUser(): void;
    deleteUser(): void;
}

export interface CountriesCrudInterface {
    createCountries(): void;
    readCountries(): Promise<CountryNameBusinessModel[] | null>;
    updateCountries(): void;
    deleteCountries(): void;
}