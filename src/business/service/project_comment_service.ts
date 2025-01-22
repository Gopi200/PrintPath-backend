import { ProjectCommentSQLCrud } from "../../data/interface/project_comment_data_interface";
import { ProjectCommentsModel } from "../model/project_comment_business_model";

/**
 * The project comment business service class
 * @author Robin Walthuis
 */
export class ProjectCommentBusinessService {
  /**
   * Creates an object of the project comment business service class
   * @author Robin Walthuis
   * @param projectCommentSQLCrud A project comment sql crud object
   */
  constructor(private projectCommentSQLCrud: ProjectCommentSQLCrud) { }

  /**
   * Gets project comments from the project comment sql crud object
   * @author Robin Walthuis
   * @param username The username of the creator of the project
   * @param createdAt The timestamp at which the project was created
   * @param limit The limit on the amount of comments requested from the database
   * @param offset The offset of comments requested from the database
   * @returns Either an array of project comment business model objects or null
   */
  public getProjectComments(
    username: string,
    createdAt: number,
    limit: string,
    offset: string
  ): Promise<ProjectCommentsModel[] | null> {
    return this.projectCommentSQLCrud.read(username, createdAt, limit, offset);
  }

  /**
   * Places a new comment on this project
   * @author Robin Walthuis
   * @param User_email The email of the writer of the comment
   * @param content The contents of the comment
   * @param Project_username The username of the creator of the project
   * @param Project_createdAt The timestamp at which the project was created
   */
  public async placeComment(
    User_email: string,
    content: string,
    Project_username: string,
    Project_createdAt: number
  ): Promise<ProjectCommentsModel | null> {
    if (content.length > 300) {
      return null;
    } else {
      return this.projectCommentSQLCrud.create(
        User_email,
        content,
        Project_username,
        Project_createdAt
      );
    }
  }

  /**
   * Edits a comment on this project
   * @author Robin Walthuis
   * @param User_email The email of the user sending the request
   * @param sentAt The timestamp at which the comment was originally sent
   * @param content The new content of the comment
   */
  public editComment(
    User_email: string,
    sentAt: string,
    content: string
  ): void {
    this.projectCommentSQLCrud.update(User_email, sentAt, content);
  }

  /**
   * Removes a comment on this project
   * @author Robin Walthuis
   * @param User_email The email of the user sending the request
   * @param sentAt The timestamp at which the comment was originally sent
   */
  public removeComment(User_email: string, sentAt: string): void {
    this.projectCommentSQLCrud.delete(User_email, sentAt);
  }
}
