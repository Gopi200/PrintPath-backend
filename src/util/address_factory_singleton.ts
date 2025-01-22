import { AddressBusinessModel } from "../business/model/address_business_model";
import { AddressData } from "./json_objects";

/**
 * @author Dewin van Zaanen
 */
export class AddressSingleton {
    private static obj: AddressSingleton | null = null;
    private constructor() { }

    static initializer(): AddressSingleton {
        if (this.obj == null) {
            this.obj = new AddressSingleton();
        }
        return this.obj;
    }

    /**
     * @author Dewin van Zaanen
     */
    createAddressBusinessModel(addressData: AddressData): AddressBusinessModel {
        return new AddressBusinessModel(
            addressData.firstName,
            addressData.lastName,
            addressData.country,
            addressData.city,
            addressData.street,
            addressData.houseNumber,
            addressData.postalCode
        )
    }
}