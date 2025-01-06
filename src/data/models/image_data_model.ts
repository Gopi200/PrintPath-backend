import { writeFileSync, readFileSync } from "fs";

export class ImageDataModel {
    public constructor(){}

    public createImage(image:Buffer): string {
        let fileName = Math.floor(Date.now() / 1000).toString();
        writeFileSync(`images/${fileName}`, image);
        return fileName
    }

    public getImage(imageTime:string): Buffer {
        return readFileSync(`images/${imageTime}`)
    }
}