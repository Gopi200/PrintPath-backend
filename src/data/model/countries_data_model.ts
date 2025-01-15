import { pool } from "../../util/database";
import { FieldPacket, RowDataPacket } from "mysql2";
import { CountryBusinessModel } from "../../business/model/country_business_model"
import { CountryFactorySingleton } from "../../util/country_factory_singleton";
import { CountryName } from "../../util/json_objects";

export class CountriesDataModel {
    public async getCountryNames(): Promise<CountryBusinessModel[] | null> {
        let returnValueArray: CountryBusinessModel[] | null = null;

        try {
            const [results, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute<RowDataPacket[]>("SELECT name FROM Country");
            returnValueArray = CountryFactorySingleton.initializer().createCountryNameBusinessModels(results as CountryName[]);
        } catch (error) {
            // TODO: Send internal server error to frontend (as a database query couldn't be made).
        }

        return returnValueArray;
    }
}