import { businessmodel } from "../../business/model/Foo";

export interface crudInterface {
    createFoo(): string;
    readFoo(id:string):Promise<businessmodel.Foo | null>;
    updateFoo(): void;
    deleteFoo(): void;
}