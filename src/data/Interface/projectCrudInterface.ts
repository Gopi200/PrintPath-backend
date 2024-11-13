import { ProjectModel } from "../../business/model/project";

export interface ProjectCrudInterface {
  create(): void;
  read(User_email: string, createdAt: number): Promise<ProjectModel | null>;
  update(): void;
  delete(): void;
}
