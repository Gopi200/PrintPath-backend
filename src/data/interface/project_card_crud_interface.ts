import { ProjectCardModel } from "../../business/model/project_card";

export interface ProjectCardCrudInterface {
  create(): void;
  read(offset: string,
    name: string,
    username: string,
    finished: boolean,
    tags: string[]): Promise<ProjectCardModel | null>;
  update(): void;
  delete(): void;
}
