import { ProjectCommentSQLCrud } from "../../data/interface/projectCommentSQLCrud";

export class ProjectCommentBusinessService {
  constructor(private projectCommentSQLCrud: ProjectCommentSQLCrud) {}

  public getProjectComments(
    username: string,
    createdAt: number,
    limit: string,
    offset: string
  ) {
    return this.projectCommentSQLCrud.read(username, createdAt, limit, offset);
  }

  public placeComment(
    User_email: string,
    content: string,
    Project_User_email: string,
    Project_createdAt: number
  ) {
    return this.projectCommentSQLCrud.create(
      User_email,
      content,
      Project_User_email,
      Project_createdAt
    );
  }

  public editComment(User_email: string, sentAt: string, content: string) {
    return this.projectCommentSQLCrud.update(User_email, sentAt, content);
  }

  public removeComment(User_email: string, sentAt: string) {
    return this.projectCommentSQLCrud.delete(User_email, sentAt);
  }
}
