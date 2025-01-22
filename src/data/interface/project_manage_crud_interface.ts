import { ProjectManageModel } from "../../business/model/project_manage_business_model";

/**
 * @author Robin Walthuis
 */
export interface ProjectManageCrudInterface {
  create(): void;
  read(
    User_email: string,
    createdAt: number
  ): Promise<ProjectManageModel | null>;
  update(
    User_email: string,
    createdAt: number,
    projectPublic: number
  ): Promise<boolean>;
  delete(): void;
}
