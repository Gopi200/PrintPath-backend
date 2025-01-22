import { settingsDescriptionBusiness } from "../../business/model/settings_business_model";
import { SettingsDataModel } from "../model/settings_data_model";
import { settingsInterface } from "./crud_interface";
/**
 * @author Bart Nieman
 */
export class SettingsCrud implements settingsInterface {

    private SettingsDataModel!: SettingsDataModel
    public constructor() {
        this.SettingsDataModel = new SettingsDataModel();

    }

    public async readDescription(email: string): Promise<settingsDescriptionBusiness | null> {
        let returnValue: settingsDescriptionBusiness | null = null;
        returnValue = await this.SettingsDataModel.readDescription(email).then((result: settingsDescriptionBusiness | null) => {
            return result;
        })

        return returnValue;
    }

    public async updateDescription(email: string, updatedDesc: string): Promise<boolean> {
        let returnValue: boolean = false;
        returnValue = await this.SettingsDataModel.updateDescription(email, updatedDesc).then((result: boolean) => {
            return result;
        });
        return returnValue;
    }

    public async updateProfilePicture(email: string, path: string): Promise<boolean> {
        let returnValue: boolean = false;
        returnValue = await this.SettingsDataModel.updateProfilePic(email, path).then((result: boolean) => {
            return result;
        });
        return returnValue;
    }


}