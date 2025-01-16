import { ProjectManageDataInterface } from "../../data/interface/project_manage_data_interface"

export class ProjectManageBusinessService {
    constructor(private projectManageDataInterface:ProjectManageDataInterface) {}

    getProject(User_email:string, createdAt:number) {
        return this.projectManageDataInterface.read(User_email, createdAt)
    }
}