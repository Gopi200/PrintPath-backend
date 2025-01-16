import { FaqQuestionData } from "../../util/json_objects";

export namespace businessmodelFaq {
    export class Faq {

        constructor(
            private topic: string,
            private names: Array<string>,
        ) {

        }

    }
}
