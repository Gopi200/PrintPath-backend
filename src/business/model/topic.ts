import { FaqQuestionData } from "../../util/JSONObjects";

export namespace BusinessModelTopic {
    export class Topic{

        constructor(
            private questions: Array<string>,
            private answers: Array<string>,
        ) {
            
        }

    }
}
