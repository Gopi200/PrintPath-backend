import { pool } from "../../util/database";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import { settingsDescriptionBusiness } from "../../business/model/settings_business_model";
import { settingsDescriptionData } from "../../util/json_objects";
import { SingletonSettingsDescription } from "../../util/settings_factory_singleton";
import path from "path";


export class SettingsDataModel {
    constructor() { }
    public async readDescription(email: string): Promise<settingsDescriptionBusiness | null> {
        let returnValue: settingsDescriptionBusiness | null = null;

        try {
            const [results, _field] = await pool.promise().execute<RowDataPacket[]>(`SELECT description FROM User WHERE username = ?`, [email]);
            returnValue = SingletonSettingsDescription.initializer().returnDescription(results[0] as settingsDescriptionData);
        } catch (error) {
            console.log(error);
        }

        return returnValue;
    }

    public async updateDescription(email: string, updatedDesc: string): Promise<boolean> {
        let returnValue: boolean = false;
        try {
            const [results, _field] = await pool.promise().execute<ResultSetHeader>(`UPDATE User SET description = ? WHERE email = ?`, [updatedDesc, email]);
            if (results.affectedRows > 0) {
                returnValue = true;
            }
            else {
            }

        } catch (error) {
            console.log(error);
        }
        return returnValue;
    }


    public async updateProfilePic(email: string, path: string): Promise<boolean> {
        let returnValue: boolean = false;
        try {
            const [results, _field] = await pool.promise().execute<ResultSetHeader>(`UPDATE User SET profilePicturePath = ? WHERE email = ?`, [path, email]);
            if (results.affectedRows > 0) {
                returnValue = true;
            }
            else {
            }

        } catch (error) {
            console.log(error);
        }
        return returnValue;
    }


}