import { ProjectModel } from "../../business/model/project";

export interface ProjectCrudInterface {
  create(): void;
  read(username: string, createdAt: number): Promise<ProjectModel | null>;
  update(): void;
  delete(): void;
}
