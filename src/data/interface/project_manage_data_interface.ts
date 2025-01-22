import { ProjectManageCrudInterface } from "./project_manage_crud_interface";
import { ProjectManageDataModel } from "../model/project_manage_data_model";
import { ProjectManageModel } from "../../business/model/project_manage_business_model";

/**
 * @author Robin Walthuis
 */
export class ProjectManageDataInterface implements ProjectManageCrudInterface {
  constructor(private projectManageDataModel: ProjectManageDataModel) {}

  create(): void {
    throw new Error("Method not implemented.");
  }
  read(
    User_email: string,
    createdAt: number
  ): Promise<ProjectManageModel | null> {
    return this.projectManageDataModel.getProject(User_email, createdAt);
  }
  update(
    User_email: string,
    createdAt: number,
    projectPublic: number
  ): Promise<boolean> {
    return this.projectManageDataModel.updateProject(
      User_email,
      createdAt,
      projectPublic
    );
  }
  delete(): void {
    throw new Error("Method not implemented.");
  }
}
