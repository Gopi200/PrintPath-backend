import { CountryBusinessModel } from "../../business/model/country_business_model";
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
    async readCountries(): Promise<CountryBusinessModel[] | null> {
        let returnValue: CountryBusinessModel[] | null = null;
        returnValue = await this.countriesDataModel.getCountryNames().then((result: CountryBusinessModel[] | null) => {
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