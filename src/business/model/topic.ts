import { FaqQuestionData } from "../../util/JSONObjects";

export class BusinessModelTopic {

    constructor(
        public questions: Array<string>,
        private answers: Array<string>,
    ) {

    }

}
