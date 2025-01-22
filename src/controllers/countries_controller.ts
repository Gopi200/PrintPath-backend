import { Request, Response } from 'express';
import { CountriesService } from '../business/service/countries_business_service';
import { CountryBusinessModel } from '../business/model/country_business_model';

/**
 * @author Dewin van Zaanen
 */
export class CountriesController {
    public constructor(private countriesService: CountriesService) { }

    /**
     * @author Dewin van Zaanen
     */
    public async getCountryNames(_req: Request, res: Response): Promise<void> {
        const countryNames: CountryBusinessModel[] | null = await this.countriesService.getCountries();

        if (countryNames == null) {
            res.status(404).send();
        } else {
            res.status(200).json(JSON.stringify(countryNames));
        }
    }
}