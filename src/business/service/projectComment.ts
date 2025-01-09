import { ProjectCommentSQLCrud } from "../../data/interface/project_comment_data_interface";

export class ProjectCommentBusinessService {
  constructor(private projectCommentSQLCrud: ProjectCommentSQLCrud) {}

  public getProjectComments(
    username: string,
    createdAt: number,
    limit: string,
    offset: string
  ) {
    return this.projectCommentSQLCrud.read(
      username,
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
