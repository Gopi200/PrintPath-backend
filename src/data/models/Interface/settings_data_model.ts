import { pool } from "../../../util/database";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import { settingsDescriptionBusiness, updateDescriptionBusiness } from "../../../business/model/settings_business_model";
import { settingsDescriptionData, settingsDescriptionUpdate } from "../../../util/JSONObjects";
import { SingletonSettingsDescription } from "../../../util/settings_factory_singleton";


export class SettingsDataModel {
    constructor() { }
    public async readDescription(email: string): Promise<settingsDescriptionBusiness | null> {
        let returnValue: settingsDescriptionBusiness | null = null;

        try {
            const [results, _field] = await pool.promise().execute<RowDataPacket[]>(`SELECT description FROM User WHERE email = "?"`, [email]);
            returnValue = SingletonSettingsDescription.initializer().returnDescription(results[0] as settingsDescriptionData);
        } catch (error) {
            console.log(error);
        }
        return returnValue;
    }

    public async updateDescription(email: string, updatedDesc: string): Promise<updateDescriptionBusiness | null> {
        let returnValue: updateDescriptionBusiness | null = null;
        try {
            const [results, _field] = await pool.promise().execute<ResultSetHeader>(`UPDATE User SET description = ? WHERE email = ?`, [updatedDesc, email]);
            if(results.affectedRows > 0){
                returnValue =SingletonSettingsDescription.initializer().returnUpdateDescription(true)
            }
            else{
            }

        } catch (error) {
            console.log(error);
        }
        return returnValue;
    }
}