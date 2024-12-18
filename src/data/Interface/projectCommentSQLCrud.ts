import { ProjectCommentsModel } from "../../business/model/projectComment";
import { ProjectCommentDataModel } from "../models/projectComment";
import { ProjectCommentsCrudInterface } from "./projectCommentCrudInterface";

export class ProjectCommentSQLCrud implements ProjectCommentsCrudInterface {
  constructor(private projectCommentDataModel: ProjectCommentDataModel) {}

  create(
    User_email: string,
    content: string,
    Project_User_email: string,
    Project_createdAt: number
  ): void {
    this.projectCommentDataModel.placeComment(
      User_email,
      content,
      Project_User_email,
      Project_createdAt
    );
  }

  read(
    username: string,
    createdAt: number,
    limit: string,
    offset: string
  ): Promise<ProjectCommentsModel[] | null> {
    return this.projectCommentDataModel.getProjectComments(
      username,
      createdAt,
      limit,
      offset
    );
  }
  update(User_email: string, sentAt: string, content: string): void {
    this.projectCommentDataModel.editComment(User_email, sentAt, content);
  }
  delete(User_email: string, sentAt: string): void {
    this.projectCommentDataModel.removeComment(User_email, sentAt);
  }
}
