import { CountryBusinessModel } from "../../business/model/country_business_model";
import { CountriesDataModel } from "../model/countries_data_model";
import { CountriesCrudInterface } from "./crud_interface"

/**
 * @author Dewin van Zaanen
 */
export class CountriesCrud implements CountriesCrudInterface {
    private countriesDataModel!: CountriesDataModel;

    constructor() {
        this.countriesDataModel = new CountriesDataModel();
    }

    /**
     * @author Dewin van Zaanen
     */
    createCountries(): void {
        throw new Error("Method not implemented.");
    }

    /**
     * @author Dewin van Zaanen
     */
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