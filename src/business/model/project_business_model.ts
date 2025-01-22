/**
 * Interface for frequently asked questions relating to a specific project as received from the database
 * @author Robin Walthuis
 */
interface FaqQuestion {
  name: string;
  answer: string;
}

/**
 * Interface for project tiers as received from the database
 * @author Robin Walthuis
 */
interface Tier {
  name: string;
  price: number;
  description: string;
  rewards: Array<string>;
  imagePath: string | null;
  createdAt: number;
}

/**
 * Interface for project updates as received from the database
 * @author Robin Walthuis
 */
interface ProjectUpdate {
  name: string;
  body: string;
}

/**
 * Interface for all project data as received from the database
 * @author Robin Walthuis
 */
export interface ProjectData {
  name: string;
  username: string;
  profilePicturePath: string;
  deadline: number;
  goal: string;
  raised: string;
  backers: number;
  frontImagePath: string | null;
  projectPublic: boolean;
  story: string | null;
  faq: Array<FaqQuestion>;
  tiers: Array<Tier> | null;
  updates: Array<ProjectUpdate>;
  commentAmount: number;
}

/**
 * Project business model class
 */
export class ProjectModel {
  /**
   * Creates an object of the project business model class
   * @author Robin Walthuis
   * @param name Name of the project
   * @param deadline Deadline on which the project becomes finished
   * @param goal The amount of money the project aims to raise
   * @param raised The amount of money the project has already raised
   * @param frontImagePath The link to the front image of the project
   * @param projectPublic Whether or not the project is public
   * @param story The long description of a project
   * @param backers The amount of people who have backed this project
   * @param username The username of the creator of the project
   * @param profilePicturePath The profile picture of the creator of the project
   * @param faq The frequently asked questions of the project
   * @param updates The updates of the project
   * @param tiers The tiers of the project
   * @param commentAmount The amount of comments on the project
   */
  constructor(
    private name: string,
    private deadline: number,
    private goal: number,
    private raised: number,
    private frontImagePath: string | null,
    private projectPublic: boolean,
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
