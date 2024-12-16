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
  update(): void {
    throw new Error("Method not implemented.");
  }
  delete(): void {
    throw new Error("Method not implemented.");
  }
}
