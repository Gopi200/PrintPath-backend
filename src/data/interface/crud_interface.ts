import { settingsDescriptionBusiness } from "../../business/model/settings_business_model";
import { UserBusinessModel } from "../../business/model/user_business_model";
import { CountryBusinessModel } from "../../business/model/country_business_model";
import { AddressData, UserData } from "../../util/json_objects";
import { ContactPrefillModel } from "../../business/model/contact_prefill_business_model";
import { NotificationModel } from "../../business/model/notification_business_model";
import { businessmodelQuestion } from "../../business/model/question";
import { businessmodelFaq } from "../../business/model/faq";
import { BusinessModelTopic } from "../../business/model/topic";
import { AddressBusinessModel } from "../../business/model/address_business_model";

/**
 * @author Dewin van Zaanen
 */
export interface settingsInterface {
    readDescription(email: string): Promise<settingsDescriptionBusiness | null>;
    updateDescription(email: string, updatedDesc: string): Promise<boolean>;
    updateProfilePicture(path: string, email: string): Promise<boolean>
}

/**
 * @author Dewin van Zaanen
 */
export interface UserCrudInterface {
    createUser(userData: UserData): Promise<UserBusinessModel | null>;
    readUser(userData: UserData): Promise<UserBusinessModel | null>
    updateUser(): void;
    deleteUser(): void;
}

/**
 * @author Dewin van Zaanen
 */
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

/**
 * Crud interface for notifications
 *
 * @author Jordy Mol
 */
export interface NotificationCrudInterface {
    create(): void;
    read(
        userEmail: string,
        archived: boolean
    ): Promise<NotificationModel | null>;
    update(
        type: string,
        userEmail: string,
        notificationName: string,
        notificationSentAt: string
    ): Promise<void>;
    delete(): void;
}

export interface faqCrudInterface {
    readFaqs(): Promise<businessmodelFaq[] | null>;
    readQuestion(question: string): Promise<businessmodelQuestion | null>;
    updateQuestion(question: any): Promise<businessmodelQuestion | null>;
    readTopic(topic: string): Promise<BusinessModelTopic | null>;
}

/**
 * @author Dewin van Zaanen
 */
export interface AddressCrudInterface {
    create(): Promise<void>;
    read(email: string): Promise<AddressBusinessModel | null>;
    update(email: string, addressData: AddressData): Promise<boolean>;
    delete(): Promise<void>;
}