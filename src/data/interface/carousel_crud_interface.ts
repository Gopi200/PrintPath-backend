import { CarouselBusinessModel } from "../../business/model/carousel_business_model";

/**
 * The carousel crud interface model.
 * @author Denny Ye
 */
export interface CarouselCrudInterface {
    create(): string;
    read(amount:Number):Promise<CarouselBusinessModel[]>;
    update(): void;
    delete(): void;
}