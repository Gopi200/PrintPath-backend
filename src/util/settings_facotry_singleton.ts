import { settingsDescriptionBusiness, updateDescriptionBusiness } from "../business/model/settings_business_model";
import { settingsDescriptionData, settingsDescriptionUpdate } from "./json_objects";

export class SingletonSettingsDescription {

    private static obj: SingletonSettingsDescription | null = null;

    private constructor() {
    }

    public static initializer(): SingletonSettingsDescription {
        if (SingletonSettingsDescription.obj == null) {
            SingletonSettingsDescription.obj = new SingletonSettingsDescription();
        }
        return SingletonSettingsDescription.obj;
    }

    public returnDescription(settingsDescriptionDatabaseRow: settingsDescriptionData): settingsDescriptionBusiness {
        let returnValue: settingsDescriptionBusiness = new settingsDescriptionBusiness(settingsDescriptionDatabaseRow.description);
        return returnValue;
    }

    public returnUpdateDescription(success: boolean): updateDescriptionBusiness {
        let returnValue: updateDescriptionBusiness = new updateDescriptionBusiness(success);
        return returnValue;
    }

}