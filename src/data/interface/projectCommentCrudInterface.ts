import { ProjectCommentsModel } from "../../business/model/projectComment";

export interface ProjectCommentsCrudInterface {
  create(
    User_email: string,
    content: string,
    Project_User_email: string,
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
