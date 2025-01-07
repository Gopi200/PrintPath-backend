import { ContactPrefillData } from "../../util/JSONObjects";

export class ContactPrefillModel implements ContactPrefillData {
    constructor(
        public name: string,
        public email: string
    ) {};
}