import { ImageDataInterface } from "../../data/interface/image_data_interface";

/**
 * The image business service class
 * @author Robin Walthuis
 */
export class ImageBusinessService {
  /**
   * Creates an object of the image business service class
   * @author Robin Walthuis
   * @param imageDataInterface A image data interface object
   */
  public constructor(private imageDataInterface: ImageDataInterface) {}

  /**
   * Creates a new image file from a buffer
   * @param image The buffer of the created image
   * @returns the name of the created file
   * @author Robin Walthuis
   */
  public createImage(image: Buffer): string {
    return this.imageDataInterface.create(image);
  }

  /**
   * Gets an image by filename
   * @param imageTime The name of the image file
   * @returns The buffer of the requested image
   * @author Robin Walthuis
   */
  public getImage(imageTime: string): Buffer {
    return this.imageDataInterface.read(imageTime);
  }
}
