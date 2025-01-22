import { pool } from "../../util/database";
import { FieldPacket, RowDataPacket } from "mysql2";
import { CountryBusinessModel } from "../../business/model/country_business_model"
import { CountryFactorySingleton } from "../../util/country_factory_singleton";
import { CountryName } from "../../util/json_objects";

/**
 * @author Dewin van Zaanen
 */
export class CountriesDataModel {
    /**
     * @author Dewin van Zaanen
     */
    public async getCountryNames(): Promise<CountryBusinessModel[] | null> {
        let returnValueArray: CountryBusinessModel[] | null = null;

        try {
            const [results, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute<RowDataPacket[]>("SELECT name FROM Country");
            returnValueArray = CountryFactorySingleton.initializer().createCountryNameBusinessModels(results as CountryName[]);
        } catch (error) {
            console.log(error);
        }

        return returnValueArray;
    }
}