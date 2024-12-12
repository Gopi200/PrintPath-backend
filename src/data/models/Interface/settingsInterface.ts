import { settingsDescriptionBusiness } from "../../../business/model/settings_business_model";

export interface settingsInterface {
    readDescription(email: string): Promise<settingsDescriptionBusiness | null>;
}