import { CommentRepliesModel, ReplyData } from "./comment_reply_business_model";

/**
 * Interface for project comment data as received from the database
 * @author Robin Walthuis
 */
export interface ProjectCommentData {
  content: string;
  sentAt: number;
  username: string;
  profilePicturePath: string;
  isBacker: number | null;
  User_email: string;
  replyAmount: number;
  replies: Array<ReplyData> | null;
}

/**
 * Project comment business model class
 * @author Robin Walthuis
 */
export class ProjectCommentsModel {
  /**
   * Creates an object of the project comment business model class
   * @author Robin Walthuis
   * @param content The content of the comment
   * @param sentAt The timestamp at which the comment was sent
   * @param username The username of the writer of the comment
   * @param profilePicturePath The link to the profile picture of the writer of the comment
   * @param isBacker Whether or not the writer of the comment is a backer of the project
   * @param User_email The email of the writer of the comment
   * @param replyAmount The amount of replies this comment has
   * @param replies The data of at most 2 replies under this comment
   */
  constructor(
    public content: string,
    public sentAt: number,
    public username: string,
    public profilePicturePath: string,
    public isBacker: boolean,
    public User_email: string,
    public replyAmount: number,
    public replies: CommentRepliesModel[] | null
  ) {}
}
