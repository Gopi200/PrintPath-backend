/**
 * Interface for all project card data as received from the database
 * @author Robin Walthuis
 */
export interface ProjectCardData {
  createdAt: number;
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

/**
 * Interface for more than 1 project card
 * @author Robin Walthuis
 */
export interface ProjectCardsData {
  projectAmount: number;
  projectData: Array<ProjectCardData>;
}

/**
 * Project card business model class
 * @author Robin Walthuis
 */
export class ProjectCardModel implements ProjectCardsData {
  /**
   * Creates an object of the project card business model class
   * @author Robin Walthuis
   * @param projectAmount The amount of projects
   * @param projectData The data of the projects
   */
  constructor(
    public projectAmount: number,
    public projectData: Array<ProjectCardData>
  ) {}
}
