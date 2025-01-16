import { CarouselDataInterface } from "../../data/interface/carousel_data_interface";
import { CarouselBusinessModel } from "../model/carousel_business_model";

export class CarouselBusinessService {
    private carouselDataInterface: CarouselDataInterface;
    public constructor(carouselDataInterface: CarouselDataInterface) {
        this.carouselDataInterface = carouselDataInterface;
    }

    getProjects(amount: Number): Promise<CarouselBusinessModel[]> {
        return this.carouselDataInterface.read(amount);
    }
}