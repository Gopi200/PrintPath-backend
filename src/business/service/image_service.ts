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
  public constructor(private imageDataInterface: ImageDataInterface) { }

  /**
   * Creates a new image file from a buffer
   * @param image The buffer of the created image
   * @returns the name of the created file
   * @author Robin Walthuis
   */
  public async createImage(image: Buffer, email: string): Promise<string> {
    return await this.imageDataInterface.create(image, email);
  }

  /**
   * Gets an image by filename
   * @param username Which user the image links to
   * @returns The buffer of the requested image
   * @author Robin Walthuis
   */
  public async getImage(username: string): Promise<Buffer> {
    return await this.imageDataInterface.read(username);
  }
}
