import { CountryNameBusinessModel } from "../../business/model/country_name_business_model";
import { CountriesDataModel } from "../model/countries_data_model";
import { CountriesCrudInterface } from "./crud_interface"

export class CountriesCrud implements CountriesCrudInterface {
    private countriesDataModel!: CountriesDataModel;

    constructor() {
        this.countriesDataModel = new CountriesDataModel();
    }

    createCountries(): void {
        throw new Error("Method not implemented.");
    }
    async readCountries(): Promise<CountryNameBusinessModel[] | null> {
        let returnValue: CountryNameBusinessModel[] | null = null;
        returnValue = await this.countriesDataModel.getCountryNames().then((result: CountryNameBusinessModel[] | null) => {
            return result;
        });
        return returnValue;
    }
    updateCountries(): void {
        throw new Error("Method not implemented.");
    }
    deleteCountries(): void {
        throw new Error("Method not implemented.");
    }
}