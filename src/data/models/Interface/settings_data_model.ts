import { pool } from "../../../util/database";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import { settingsDescriptionBusiness, updateDescriptionBusiness } from "../../../business/model/settings_business_model";
import { settingsDescriptionData, settingsDescriptionUpdate } from "../../../util/json_objects";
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

    public async updateDescription(email: string, updatedDesc: string): Promise<updateDescriptionBusiness | null> {
        let returnValue: updateDescriptionBusiness | null = null;
        console.log(email, updatedDesc)
        try {
            const [results, _field] = await pool.promise().execute<ResultSetHeader>(`UPDATE User SET description = ? WHERE email = ?`, [updatedDesc, email]);
            console.log("Direct db query result in data model:", results);
            if(results.affectedRows > 0){
                console.log('return value is true')
                returnValue =SingletonSettingsDescription.initializer().returnUpdateDescription(true)
            }
            else{
                console.log('return value is false')
            }

        } catch (error) {
            console.log(error);
        }
        console.log("Data model return value:", returnValue);
        return returnValue;
    }
}