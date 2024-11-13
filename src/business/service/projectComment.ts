import { ProjectCommentSQLCrud } from "../../data/Interface/projectCommentSQLCrud";

export class ProjectCommentBusinessService {
  constructor(private projectCommentSQLCrud: ProjectCommentSQLCrud) {}

  public getProjectComments(
    User_email: string,
    createdAt: number,
    limit: string,
    offset: string
  ) {
    return this.projectCommentSQLCrud.read(
      User_email,
      createdAt,
      limit,
      offset
    );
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
}
