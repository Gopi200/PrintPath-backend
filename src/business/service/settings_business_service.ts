import { settingsInterface } from "../../data/models/Interface/settingsInterface";
import { settingsDescriptionBusiness, updateDescriptionBusiness } from "../model/settings_business_model";

export class SettingsBusinessService {
    public constructor(private mysqlCrudInterface: settingsInterface) { }

    // Check adminlogin by user
    public async GetDescriptionByUser(email: string): Promise<settingsDescriptionBusiness | null> {
        let result: settingsDescriptionBusiness | null = await this.mysqlCrudInterface.readDescription(email).then((settingsDescription: settingsDescriptionBusiness | null) => {
                console.log("Busnisses service result:", settingsDescription);
                return settingsDescription;
            });
        console.log("Busnisses service result:", result);
        return result;
    }

    public async UpdateDescriptionByUser(email: string, updatedDesc: string){
        let result: updateDescriptionBusiness | null = await this.mysqlCrudInterface.updateDescription(email, updatedDesc).then((settingsDescription: updateDescriptionBusiness | null) => {
                console.log("Busnisses service result:", settingsDescription);
                return settingsDescription;
            });
            return result
    }

}