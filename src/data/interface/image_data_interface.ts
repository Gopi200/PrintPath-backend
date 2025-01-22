import { ImageDataModel } from "../model/image_data_model";
import { ImageCrudInterface } from "./image_crud_interface";

/**
 * @author Robin Walthuis
 */
export class ImageDataInterface implements ImageCrudInterface {
  public constructor(private imageDataModel: ImageDataModel) { }

  async create(image: Buffer, email: string): Promise<string> {
    return await this.imageDataModel.createImage(image, email);
  }
  async read(username: string): Promise<Buffer> {
    return await this.imageDataModel.getImage(username);
  }
  createProject(image: Buffer): string {
    return this.imageDataModel.createProjectImage(image);
  }
  readProject(imageTime: string): Buffer {
    return this.imageDataModel.getProjectImage(imageTime);
  }
  update(): void {
    throw new Error("Method not implemented.");
  }
  delete(): void {
    throw new Error("Method not implemented.");
  }
}
