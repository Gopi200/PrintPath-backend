import { CarouselCrudInterface } from "./carousel_crud_interface";
import { CarouselDataModel } from "../model/carousel_data_model";
import { CarouselBusinessModel } from "../../business/model/carousel_business_model";

/**
 * The carousel data interface model.
 * @author Denny Ye
 */
export class CarouselDataInterface implements CarouselCrudInterface {

    private carouselDataModel: CarouselDataModel; //definieer private carouselDataModel.
    public constructor(carouselDataModel: CarouselDataModel) { //constructor met parameter carouselDataModel, dat een object is van carouselDataModel. Dat ook weer geïmporteerd is zoals te zien op lijn 2.
        this.carouselDataModel = carouselDataModel; //initialiseren van de variabele private carouselDataModel op lijn 5.
    }

    create(): string {
        throw new Error("Method not implemented.");
    }
    read(amount: Number): Promise<CarouselBusinessModel[]> {
        return this.carouselDataModel.getProjects(amount);
    }
    update(): void {
        throw new Error("Method not implemented.");
    }
    delete(): void {
        throw new Error("Method not implemented.");
    }
}