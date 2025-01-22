import { settingsDescriptionBusiness } from "../business/model/settings_business_model";
import { SettingsBusinessService } from "../business/service/settings_business_service";

import * as express from 'express';
import { UserController } from "./user_controller";


export class settingsController {


    public constructor(private SettingsBusinessService: SettingsBusinessService) { }
/**
 * @author Bart Nieman
 */
    public async GetDescriptionByUser(req: express.Request, res: express.Response) {
        try {
            let settingsDescription: settingsDescriptionBusiness | null = await this.SettingsBusinessService.GetDescriptionByUser(req.params.username);

            if (settingsDescription != null) {
                // send response to client
                res.status(200).json(
                    settingsDescription
                );
            } else {
                res.status(404).send();
            }
        } catch {
            res.status(500).send();
        }
    }

    /**
 * @author Bart Nieman
 */
    public async updateDescription(req: express.Request, res: express.Response) {
        try {
            const email: string | null = UserController.initializer().checkAuthorization(req.headers);
            const updatedDesc: string = req.body.description;
            if (email != null && updatedDesc != null) {
                let settingsDescription: boolean = await this.SettingsBusinessService.UpdateDescriptionByUser(email, updatedDesc);
                if (settingsDescription) {
                    res.status(200).json({
                        "description": updatedDesc
                    });
                } else {
                    res.status(404).send();
                }
            } else {
                res.status(400).send();
            }


        } catch {
            res.status(500).send();
        }
    }

    public async updateProfilePicture(path: string, email: string, req: express.Request, res: express.Response){
        try {
            if (path) {
                let settingsProfilePicture: boolean = await this.SettingsBusinessService.UpdateProfilePictureByUser(path, email);
                if (settingsProfilePicture) {
                    res.status(200).json({
                        "path": path
                    });
                } else {
                    res.status(404).send();
                }
            } else {
                res.status(400).send();
            }


        } catch {
            res.status(500).send();
        }
    }


}
