/**
 * Interface for all project card data as received from the database
 * @author Robin Walthuis
 */
export interface ProjectManageData {
    goal: string;
    name: string;
    frontImagePath: string | null;
    deadline: number;
    description: string;
    public: number;
    tags: string[] | null
  }
  
  /**
   * Project card business model class
   * @author Robin Walthuis
   */
  export class ProjectManageModel {
    /**
     * Creates an object of the project card business model class
     * @author Robin Walthuis
     */
    constructor(
      public goal: number,
      public name: string,
      public frontImagePath: string | null,
      public deadline: number,
      public description: string,
      public projectPublic: boolean,
      public tags: string[] | null
    ) {}
  }
  