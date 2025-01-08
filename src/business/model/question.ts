import { FaqQuestionData } from "../../util/JSONObjects";

export namespace businessmodelQuestion {
    export class Question {

        constructor(
            public name: string,
            public answer: string,
            public topic: string,
            public id: string
        ) {

        }

    }
}
