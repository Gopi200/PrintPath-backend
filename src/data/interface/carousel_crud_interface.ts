import { CarouselBusinessModel } from "../../business/model/carousel_business_model";


export interface CarouselCrudInterface {
    create(): string;
    read(amount:Number):Promise<CarouselBusinessModel[]>;
    update(): void;
    delete(): void;
}