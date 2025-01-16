import { ProjectManageCrudInterface } from "./project_manage_crud_interface";
import { ProjectManageDataModel } from "../model/project_manage_data_model";

export class ProjectManageDataInterface implements ProjectManageCrudInterface {
    constructor(private projectManageDataModel: ProjectManageDataModel) {}

    create(): void {
        throw new Error("Method not implemented.");
    }
    read(User_email:string, createdAt: number): Promise< | null> {
        return this.projectManageDataModel.getProject(User_email, createdAt)
    }
    update(): void {
        throw new Error("Method not implemented.");
    }
    delete(): void {
        throw new Error("Method not implemented.");
    }
}