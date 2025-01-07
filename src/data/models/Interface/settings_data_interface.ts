// FILE: mysql_crud_interface.ts

import { settingsInterface } from "./settingsInterface";
import { settingsDescriptionBusiness, updateDescriptionBusiness } from "../../../business/model/settings_business_model";
import { SettingsDataModel } from "./settings_data_model";
import { pool } from "../../../util/database";
import { RowDataPacket } from "mysql2";
import { SingletonSettingsDescription } from "../../../util/settings_facotry_singleton";
import { settingsDescriptionData } from "../../../util/json_objects";

export class MysqlCrudSettingsInterface implements settingsInterface {

    private SettingsDataModel!: SettingsDataModel
    public constructor() {
            this.SettingsDataModel = new SettingsDataModel();

        }

    public async readDescription(email: string): Promise<settingsDescriptionBusiness | null> {
        let returnValue: settingsDescriptionBusiness | null = null;

        try {
            const [results, _field] = await pool.promise().execute<RowDataPacket[]>(`SELECT description FROM User WHERE email = ?`, [email]);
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
                returnValue = await this.SettingsDataModel.updateDescription(email, updatedDesc).then((result: updateDescriptionBusiness | null) => {
                    console.log("mysqlinterface result:", result);
                    return result;
                });
                console.log("mysqlinterface returnValue:", returnValue);
                return returnValue;
            }
}