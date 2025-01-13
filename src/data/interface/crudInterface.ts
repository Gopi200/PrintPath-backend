import { businessmodel } from "../../business/model/foo";

export interface crudInterface {
  create(): string;
  read(id: string): Promise<businessmodel.Foo | null>;
  update(): void;
  delete(): void;
}
