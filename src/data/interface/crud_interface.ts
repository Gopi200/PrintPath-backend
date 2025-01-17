import { businessmodel } from "../../business/model/foo";
import { settingsDescriptionBusiness } from "../../business/model/settings_business_model";

export interface crudInterface {
    createFoo(): string;
    readFoo(id:string):Promise<businessmodel.Foo | null>;
    updateFoo(): void;
    deleteFoo(): void;
}

export interface settingsInterface {
    readDescription(email: string): Promise<settingsDescriptionBusiness | null>;
    updateDescription(email: string, updatedDesc: string): Promise<boolean>
}