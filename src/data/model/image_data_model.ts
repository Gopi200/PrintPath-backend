import { writeFileSync, readFileSync } from "fs";

/**
 * The image data model class
 * @author Robin Walthuis
 */
export class ImageDataModel {
  /**
   * Creates an image file with the current unix timestamp as filename
   * @param image The image as a buffer
   * @returns The filename
   * @author Robin Walthuis
   */
  public createImage(image: Buffer): string {
    let fileName = Math.floor(Date.now() / 1000).toString();
    writeFileSync(`images/${fileName}`, image);
    return fileName;
  }

  /**
   * Gets an image file by name
   * @param imageTime The file name
   * @returns The image as a buffer
   * @author Robin Walthuis
   */
  public getImage(imageTime: string): Buffer {
    return readFileSync(`images/${imageTime}`);
  }
}
