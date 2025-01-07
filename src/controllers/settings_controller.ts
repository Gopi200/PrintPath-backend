import { settingsDescriptionBusiness, updateDescriptionBusiness } from "../business/model/settings_business_model";
import { settingsInterface } from "../data/models/Interface/settingsInterface";
import { SettingsBusinessService } from "../business/service/settings_business_service";

import * as express from 'express';


export class settingsController {


    public constructor(private SettingsBusinessService: SettingsBusinessService) { }

    // Check adminlogin by user
    public async GetDescriptionByUser(email: string, req : express.Request, res: express.Response): Promise<settingsDescriptionBusiness | null> {
        let result: settingsDescriptionBusiness | null;
        // send data to service
        let settingsDescription: settingsDescriptionBusiness | null = await this.SettingsBusinessService.GetDescriptionByUser(email);

        // send response to client
        console.log(settingsDescription)
        res.status(200).json(
            settingsDescription
        )

        return settingsDescription;
    }

    public async updateDescription(email: string, updatedDesc: string, req : express.Request, res: express.Response){
        let settingsDescription: updateDescriptionBusiness | null = await this.SettingsBusinessService.UpdateDescriptionByUser(email, updatedDesc);
        console.log("SettingsDescription in controller: ",settingsDescription)
        if(settingsDescription && updatedDesc){
            res.status(200).json({
                "description" : updatedDesc
            })
        }
        if(settingsDescription == null){
            res.status(400).json({
                "error":"An error has occured. Try again later."
            })
        }
    }


}
