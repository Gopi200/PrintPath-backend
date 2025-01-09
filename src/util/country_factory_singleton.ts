import { CountryNameBusinessModel } from "../business/model/country_name_business_model";
import { CountryName } from "./json_objects";

export class CountryFactorySingleton {
    private static obj: CountryFactorySingleton | null = null;

    private constructor() { }

    public static initializer(): CountryFactorySingleton {
        if (CountryFactorySingleton.obj == null) {
            CountryFactorySingleton.obj = new CountryFactorySingleton();
        }
        return CountryFactorySingleton.obj;
    }

    public createCountryNameBusinessModels(countryDatabaseRows: CountryName[]): CountryNameBusinessModel[] {
        const returnValueArray: CountryNameBusinessModel[] = [];

        for (let i = 0; i < countryDatabaseRows.length; i++) {
            let countryNameBusinessModel: CountryNameBusinessModel = new CountryNameBusinessModel(countryDatabaseRows[i].name);
            returnValueArray.push(countryNameBusinessModel);
        }

        return returnValueArray;
    }
}