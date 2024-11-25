import { ProjectStatus } from "./project";

export interface ProjectCardData {
  createdAt: number;
  status: ProjectStatus;
  raised: number;
  name: string;
  frontImagePath: string | null;
  email: string;
  username: string;
  profilePicturePath: string;
  backers: number;
  tiers: number;
  deadline: number;
  description: string;
}

export interface ProjectCardsData {
    projectAmount: number,
    projectData: Array<ProjectCardData>
}

export class ProjectCardModel implements ProjectCardsData {
  constructor(
    public projectAmount: number,
    public projectData: Array<ProjectCardData>
  ) {}
}
