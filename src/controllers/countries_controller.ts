import { Request, Response } from 'express';
import { CountriesService } from '../business/service/countries_service';
import { CountryNameBusinessModel } from '../business/model/country_name_business_model';

export class CountriesController {
    public constructor(private countriesService: CountriesService) { }

    public async getCountryNames(_req: Request, res: Response): Promise<void> {
        const countryNames: CountryNameBusinessModel[] | null = await this.countriesService.getCountries();

        if (countryNames == null) {
            res.statusCode = 404;
        } else {
            res.status(200).json(JSON.stringify(countryNames));
        }
    }
}