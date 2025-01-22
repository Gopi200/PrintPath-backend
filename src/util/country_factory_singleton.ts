import { CountryBusinessModel } from "../business/model/country_business_model";
import { CountryName } from "./json_objects";

/**
 * @author Dewin van Zaanen
 */
export class CountryFactorySingleton {
    private static obj: CountryFactorySingleton | null = null;

    private constructor() { }

    /**
     * @author Dewin van Zaanen
     */
    public static initializer(): CountryFactorySingleton {
        if (CountryFactorySingleton.obj == null) {
            CountryFactorySingleton.obj = new CountryFactorySingleton();
        }
        return CountryFactorySingleton.obj;
    }

    /**
     * @author Dewin van Zaanen
     */
    public createCountryNameBusinessModels(countryDatabaseRows: CountryName[]): CountryBusinessModel[] {
        const returnValueArray: CountryBusinessModel[] = [];

        for (let i = 0; i < countryDatabaseRows.length; i++) {
            let countryNameBusinessModel: CountryBusinessModel = new CountryBusinessModel(countryDatabaseRows[i].name);
            returnValueArray.push(countryNameBusinessModel);
        }

        return returnValueArray;
    }
}