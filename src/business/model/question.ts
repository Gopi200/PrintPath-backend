import { FaqQuestionData } from "../../util/JSONObjects";

export namespace businessmodelQuestion {
    export class Question {

        constructor(
            private name: string,
            private answer: string,
            private topic: string,
            private id: string
        ) {

        }

    }
}
