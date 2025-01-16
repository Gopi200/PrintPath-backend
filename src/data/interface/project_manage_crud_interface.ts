/**
 * @author Robin Walthuis
 */
export interface ProjectManageCrudInterface {
  create(): void;
  read(User_email:string, createdAt:number): Promise< | null>;
  update(): void;
  delete(): void;
}
