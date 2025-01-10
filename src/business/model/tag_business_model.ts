/**
 * The data of a tag as received from the database
 * @author Robin Walthuis
 */
export interface TagData {
  name: string;
}

/**
 * The tag business model class
 * @author Robin Walthuis
 */
export class TagModel {
  /**
   * Creates an object of the tag business model class
   * @author Robin Walthuis
   * @param name The name of the tag
   */
  constructor(private name: string) {}
}
