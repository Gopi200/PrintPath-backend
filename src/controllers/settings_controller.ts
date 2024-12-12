import { settingsDescriptionBusiness } from "../business/model/settings_business_model";
import { settingsInterface } from "../data/models/Interface/settingsInterface";
import { SettingsBusinessService } from "../business/service/settings_business_service";

export class settingsController {


    public constructor(private SettingsBusinessService: SettingsBusinessService) { }

    // Check adminlogin by user
    public async GetDescriptionByUser(email: string): Promise<settingsDescriptionBusiness | null> {
        let result: settingsDescriptionBusiness | null;
        // send data to service
        let settingsDescription: settingsDescriptionBusiness | null = await this.SettingsBusinessService.GetDescriptionByUser(email);

        // send response to client
        console.log(settingsDescription)

        return settingsDescription;
    }
}
