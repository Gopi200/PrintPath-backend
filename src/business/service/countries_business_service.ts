import { CountriesCrudInterface } from "../../data/interface/crud_interface";
import { CountryBusinessModel } from "../model/country_business_model";

/**
 * @author Dewin van Zaanen
 */
export class CountriesService {
    public constructor(private countriesCrud: CountriesCrudInterface) { }

    /**
     * Function for getting Foo object by id.
     * @param id, string is Id of Foo object
     * @returns null if no Foo is found else Foo (business model) object.
     * @author Dewin van Zaanen
     */
    public async getCountries(): Promise<CountryBusinessModel[] | null> {
        let result: CountryBusinessModel[] | null = await this.countriesCrud.readCountries().then((countries: CountryBusinessModel[] | null) => {
            return countries;
        });

        return result;
    }
}