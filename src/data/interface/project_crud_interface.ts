import { ProjectModel } from "../../business/model/project_business_model";

/**
 * @author Robin Walthuis
 */
export interface ProjectCrudInterface {
  create(): void;
  read(username: string, createdAt: number): Promise<ProjectModel | null>;
  update(): void;
  delete(): void;
}
