import { writeFileSync, readFileSync } from "fs";

/**
 * The image data model class
 * @author Robin Walthuis
 */
export class ImageDataModel {
<<<<<<< Updated upstream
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
=======
  public async createImage(image: Buffer, email: string): Promise<string> {
    const fileName = Math.floor(Date.now() / 1000).toString();
    writeFileSync(`images/${fileName}.png`, image);

    const [result, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute<RowDataPacket[]>(`
UPDATE User SET profilePicturePath = ? WHERE email = ?;
`,
      [fileName, email]
    );

    return fileName;
  }

  public async getImage(username: string): Promise<Buffer> {
    // TODO: This should be gotten from the UserBusinessModel cache if possible, otherwise make a request.
    const [result, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute<RowDataPacket[]>(`
SELECT profilePicturePath FROM User WHERE username = ?;
      `,
      [username]
    );

    const profilePicture: ProfilePicture = result[0] as ProfilePicture;

    if (profilePicture.profilePicturePath != "" || profilePicture.profilePicturePath != undefined) {
      try {
        const image: Buffer = readFileSync(`images/${profilePicture.profilePicturePath}.png`);
        return image;
      } catch {
        return readFileSync(`images/user.png`);
      }
    } else {
      return readFileSync(`images/user.png`);
    }
>>>>>>> Stashed changes
  }

  /**
   * Creates an image file with the current unix timestamp as filename
   * @param image The image as a buffer
   * @returns The filename
   * @author Robin Walthuis
   */
  public createProjectImage(image: Buffer): string {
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
  public getProjectImage(imageTime: string): Buffer {
    return readFileSync(`images/${imageTime}`);
  }
}
