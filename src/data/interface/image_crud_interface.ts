/**
 * @author Robin Walthuis
 */
export interface ImageCrudInterface {
  create(image: Buffer, email: string): Promise<string>;
  read(imageTime: string): Promise<Buffer>;
  update(): void;
  delete(): void;
}
