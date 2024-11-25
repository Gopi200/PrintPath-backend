export enum ProjectStatus {
  Live = "Live",
  Private = "Private",
  Finished = "Finished",
  Suspended = "Suspended",
}

interface FaqQuestion {
  name: string;
  answer: string;
}

interface Tier {
  name: string;
  price: number;
  description: string;
  rewards: Array<string>;
  imagePath: string | null;
}

interface ProjectUpdate {
  name: string;
  body: string;
}

export interface ProjectData {
  name: string;
  username: string;
  profilePicturePath: string;
  deadline: number;
  goal: string;
  raised: string;
  backers: number;
  frontImagePath: string | null;
  status: ProjectStatus; //String
  story: string | null;
  faq: Array<FaqQuestion>;
  tiers: Array<Tier> | null;
  updates: Array<ProjectUpdate>;
  commentAmount: number;
}

export class ProjectModel {
  constructor(
    private name: string,
    private deadline: number,
    private goal: number,
    private raised: number,
    private frontImagePath: string | null,
    private status: ProjectStatus,
    private story: string | null,
    private backers: number,
    private username: string,
    private profilePicturePath: string,
    private faq: Array<FaqQuestion> | null,
    private updates: Array<ProjectUpdate> | null,
    private tiers: Array<Tier> | null,
    private commentAmount: number
  ) {}
}
