import { ImageDataInterface } from "../../data/interface/image_data_interface";

export class ImageBusinessService {

    public constructor (private imageDataInterface:ImageDataInterface) {}

    public createImage(image:Buffer): string {
        return this.imageDataInterface.create(image)
    }

    public getImage(imageTime:string): Buffer {
        return this.imageDataInterface.read(imageTime)
    }
}