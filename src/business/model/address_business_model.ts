import { AddressData } from "../../util/json_objects";

export class AddressBusinessModel {
    constructor(
        private firstName: string,
        private lastName: string,
        private country: string,
        private city: string,
        private street: string,
        private houseNumber: string,
        private postalCode: string
    ) { }

    getAsAddressData(): AddressData {
        return this as unknown as AddressData;
    }
}