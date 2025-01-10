/**
 * Interface for project comment reply data as received from the database.
 * @author Robin Walthuis
 */
export interface ReplyData {
  content: string;
  sentAt: number;
  username: string;
  profilePicturePath: string;
  isBacker: number | null;
  User_email: string;
}

/**
 * Project comment reply business model class
 * @author Robin Walthuis
 */
export class CommentRepliesModel {
  /**
   * Creates an object of the project comment reply business model class
   * @author Robin Walthuis
   * @param content Reply content
   * @param sentAt Timestamp at which the reply was sent
   * @param username Username of the user who sent the reply
   * @param profilePicturePath Profile picture path of the user who sent the reply
   * @param isBacker Whether or not the user who sent the reply is a backer of the project it is under
   * @param User_email Email of the user who sent the reply
   */
  constructor(
    public content: string,
    public sentAt: number,
    public username: string,
    public profilePicturePath: string,
    public isBacker: boolean,
    public User_email: string
  ) {}
}
