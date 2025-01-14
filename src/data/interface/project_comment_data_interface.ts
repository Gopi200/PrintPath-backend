import { ProjectCommentsModel } from "../../business/model/project_comment_business_model";
import { ProjectCommentDataModel } from "../model/project_comment_data_model";
import { ProjectCommentsCrudInterface } from "./project_comment_crud_interface";

/**
 * @author Robin Walthuis
 */
export class ProjectCommentSQLCrud implements ProjectCommentsCrudInterface {
  constructor(private projectCommentDataModel: ProjectCommentDataModel) {}

  create(
    User_email: string,
    content: string,
    Project_username: string,
    Project_createdAt: number
  ): void {
    this.projectCommentDataModel.placeComment(
      User_email,
      content,
      Project_username,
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
