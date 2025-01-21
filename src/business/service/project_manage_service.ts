import { ProjectManageDataInterface } from "../../data/interface/project_manage_data_interface"
import { ProjectManageModel } from "../model/project_manage_business_model"

export class ProjectManageBusinessService {
    constructor(private projectManageDataInterface:ProjectManageDataInterface) {}

    getProject(User_email:string, createdAt:number): Promise<ProjectManageModel | null> {
        return this.projectManageDataInterface.read(User_email, createdAt)
    }

    updateProject(User_email:string, createdAt:number, projectPublic:number): Promise<boolean> {
        return this.projectManageDataInterface.update(User_email, createdAt, projectPublic)
    }
}