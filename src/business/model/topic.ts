import { FaqQuestionData } from "../../util/json_objects";

export namespace BusinessModelTopic {
    export class Topic {

        constructor(
            private questions: Array<string>,
            private answers: Array<string>,
        ) {

        }

    }
}
