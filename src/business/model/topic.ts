import { FaqQuestionData } from "../../util/JSONObjects";

export class BusinessModelTopic {

    constructor(
        private questions: Array<string>,
        private answers: Array<string>,
    ) {

    }

}
