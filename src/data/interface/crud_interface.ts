import { settingsDescriptionBusiness } from "../../business/model/settings_business_model";
import { UserBusinessModel } from "../../business/model/user_business_model";
import { CountryBusinessModel } from "../../business/model/country_business_model";
import { UserData } from "../../util/json_objects";
import { ContactPrefillModel } from "../../business/model/contact_prefill_business_model";
import { AdminLoginBusiness } from "../../business/model/adminlogin_business_model";

export interface settingsInterface {
    readDescription(email: string): Promise<settingsDescriptionBusiness | null>;
    updateDescription(email: string, updatedDesc: string): Promise<boolean>;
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

/**
 * Crud interface for Contact
 *
 * @author Jordy Mol
 */
export interface ContactCrudInterface {
    create(
        name: string,
        email: string,
        question: string
    ): Promise<void>;
    read(
        userEmail: string
    ): Promise<ContactPrefillModel | null>;
    update(): void;
    delete(): void;
}

export interface AdminCrudInterface {
    readAdminLogin(username: string, password: string): Promise<AdminLoginBusiness | null>;
}