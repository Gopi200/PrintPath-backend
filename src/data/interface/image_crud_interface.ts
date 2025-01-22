/**
 * @author Robin Walthuis
 */
export interface ImageCrudInterface {
  create(image: Buffer): string;
  read(imageTime: string): Buffer;
  update(): void;
  delete(): void;
}
