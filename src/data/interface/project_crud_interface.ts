import { ProjectModel } from "../../business/model/project_business_model";

/**
 * @author Robin Walthuis
 */
export interface ProjectCrudInterface {
  create(
    User_email: string,
    name: string,
    description: string,
    goal: number,
    deadline: number,
    frontImagePath: string
  ): Promise<number>;
  read(username: string, createdAt: number): Promise<ProjectModel | null>;
  update(
    User_email: string,
    createdAt: number,
    name: string,
    description: string,
    goal: number,
    deadline: number,
    frontImagePath: string
  ): void;
  delete(): void;
}
