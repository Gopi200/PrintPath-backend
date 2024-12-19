import { pool } from "../../../util/database";
import { RowDataPacket } from "mysql2";
import { settingsDescriptionBusiness } from "../../../business/model/settings_business_model";
import { settingsDescriptionData } from "../../../util/json_objects";
import { SingletonSettingsDescription } from "../../../util/settings_facotry_singleton";


export class SettingsDataModel {
    constructor() { }
    public async readDescription(email: string): Promise<settingsDescriptionBusiness | null> {
        let returnValue: settingsDescriptionBusiness | null = null;

        try {
            const [results, _field] = await pool.promise().execute<RowDataPacket[]>(`SELECT description FROM User WHERE email = "?"`, [email]);
            console.log("Direct db query result in data model:", results);
            returnValue = SingletonSettingsDescription.initializer().returnDescription(results[0] as settingsDescriptionData);
        } catch (error) {
            console.log(error);
        }
        console.log("Data model return value:", returnValue);
        return returnValue;
    }

    public async updateDescription(email: string, updatedDesc: string): Promise<settingsDescriptionBusiness | null> {
        let returnValue: settingsDescriptionBusiness | null = null;

        try {
            const [results, _field] = await pool.promise().execute<RowDataPacket[]>(`UPDATE User WHERE email = "?" SET description = "?"`, [email, updatedDesc]);
            console.log("Direct db query result in data model:", results);
            returnValue = SingletonSettingsDescription.initializer().returnDescription(results[0] as settingsDescriptionData);
        } catch (error) {
            console.log(error);
        }
        console.log("Data model return value:", returnValue);
        return returnValue;
    }
}