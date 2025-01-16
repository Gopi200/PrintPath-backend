import { businessmodel } from "../../business/model/Foo";
import { UserBusinessModel } from "../../business/model/user_business_model";
import { CountryBusinessModel } from "../../business/model/country_business_model";
import { UserData } from "../../util/json_objects";

export interface crudInterface {
    createFoo(): string;
    readFoo(id: string): Promise<businessmodel.Foo | null>;
    updateFoo(): void;
    deleteFoo(): void;
}

export interface UserCrudInterface {
    createUser(userData: UserData): Promise<UserBusinessModel | null>;
    readUser(userData: UserData): Promise<UserBusinessModel | null>
    updateUser(): void;
    deleteUser(): void;
}

export interface CountriesCrudInterface {
    createCountries(): void;
    readCountries(): Promise<CountryBusinessModel[] | null>;
    updateCountries(): void;
    deleteCountries(): void;
}