import { AddressCrudInterface } from "../../data/interface/crud_interface";
import { AddressData } from "../../util/json_objects";
import { AddressBusinessModel } from "../model/address_business_model";

/**
 * @author Dewin van Zaanen
 */
export class AddressService {
    constructor(private addressCrud: AddressCrudInterface) { }

    /**
     * @author Dewin van Zaanen
     */
    async getUserAddress(email: string): Promise<AddressBusinessModel | null> {
        return await this.addressCrud.read(email);
    }

    /**
     * @author Dewin van Zaanen
     */
    async updateUserAddress(email: string, addressData: AddressData): Promise<number> {
        let statusCode: number;
        if (
            addressData.firstName != undefined &&
            addressData.lastName != undefined &&
            addressData.country != undefined &&
            addressData.street != undefined &&
            addressData.houseNumber != undefined &&
            addressData.postalCode != undefined &&
            addressData.firstName != undefined &&
            addressData.lastName.length > 0 &&
            addressData.country.length > 0 &&
            addressData.street.length > 0 &&
            addressData.houseNumber.length > 0 &&
            addressData.postalCode.length > 0
        ) {
            const success: boolean = await this.addressCrud.update(email, addressData);
            if (success) {
                statusCode = 200;
            } else {
                statusCode = 500;
            }
        } else {
            statusCode = 400;
        }
        return statusCode;
    }
}