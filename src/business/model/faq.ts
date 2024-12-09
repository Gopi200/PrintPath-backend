import { FaqQuestionData } from "../../util/JSONObjects";

export namespace businessmodelFaq {
    export class Faq{

        constructor(
            private topic: string,
            private names: Array<string>,
            private answers: Array<string>
        ) {
            
        }

    }
}
