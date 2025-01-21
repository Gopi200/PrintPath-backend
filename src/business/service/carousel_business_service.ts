import { CarouselDataInterface } from "../../data/interface/carousel_data_interface";
import { CarouselBusinessModel } from "../model/carousel_business_model";

/**
 * Carousel business service
 * @author Denny Ye
 */
export class CarouselBusinessService {

    private carouselDataInterface: CarouselDataInterface;
    /**
     * Creates an object of the carousel business service class
     * @author Denny Ye
     * @param carouselDataInterface an object of the carousel data interface
     */
    public constructor(carouselDataInterface: CarouselDataInterface) {
        this.carouselDataInterface = carouselDataInterface;
    }

    /**
     * 
     * @param amount the amount of numbers.
     * @returns { Promise<CarouselBusinessModel[]> }
     */
    getProjects(amount: Number): Promise<CarouselBusinessModel[]> {
        return this.carouselDataInterface.read(amount);
    }
}