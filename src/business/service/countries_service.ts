import { CountriesCrudInterface } from "../../data/interface/crud_interface";
import { CountryNameBusinessModel } from "../model/country_name_business_model";

export class CountriesService {
    public constructor(private countriesCrud: CountriesCrudInterface) { }

    /**
     * Function for getting Foo object by id.
     * @param id, string is Id of Foo object
     * @returns null if no Foo is found else Foo (business model) object.
     */
    public async getCountries(): Promise<CountryNameBusinessModel[] | null> {
        let result: CountryNameBusinessModel[] | null = await this.countriesCrud.readCountries().then((countries: CountryNameBusinessModel[] | null) => {
            return countries;
        });

        return result;
    }
}