import { FooData } from "../../util/json_objects";

export namespace businessmodel {
    export class Foo {

        constructor(private id: string,
            private description: string) {
        }
    }
}