import { ProjectCommentsModel } from "../../business/model/project_comment_business_model";

/**
 * @author Robin Walthuis
 */
export interface ProjectCommentsCrudInterface {
  create(
    User_email: string,
    content: string,
    Project_username: string,
    Project_createdAt: number
  ): void;
  read(
    User_email: string,
    createdAt: number,
    limit: string,
    offset: string
  ): Promise<ProjectCommentsModel[] | null>;
  update(): void;
  delete(): void;
}
