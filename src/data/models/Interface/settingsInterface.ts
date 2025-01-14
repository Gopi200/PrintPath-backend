import { settingsDescriptionBusiness, updateDescriptionBusiness } from "../../../business/model/settings_business_model";

export interface settingsInterface {
    readDescription(email: string): Promise<settingsDescriptionBusiness | null>;
    updateDescription(email: string, updatedDesc: string): Promise<updateDescriptionBusiness | null>
}