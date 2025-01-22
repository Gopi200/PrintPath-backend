import { settingsInterface } from "../../data/interface/crud_interface";
import { settingsDescriptionBusiness } from "../model/settings_business_model"

export class SettingsBusinessService {
    public constructor(private mysqlCrudInterface: settingsInterface) { }

    /**
     * @author Bart Nieman
     */
    public async GetDescriptionByUser(email: string): Promise<settingsDescriptionBusiness | null> {
        let result: settingsDescriptionBusiness | null = await this.mysqlCrudInterface.readDescription(email).then((settingsDescription: settingsDescriptionBusiness | null) => {
            return settingsDescription;
        });
        return result;
    }

    /**
     * @author Bart Nieman
     */
    public async UpdateDescriptionByUser(email: string, updatedDesc: string) {
        let result: boolean = await this.mysqlCrudInterface.updateDescription(email, updatedDesc).then((settingsDescription: boolean) => {
            return settingsDescription;
        });
        return result
    }
    
    public async UpdateProfilePictureByUser(path: string, email: string) {
        let result: boolean = await this.mysqlCrudInterface.updateProfilePicture(path, email).then((settingsDescription: boolean) => {
            return settingsDescription;
        });
        return result
    }

}