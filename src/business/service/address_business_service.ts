import { AddressCrudInterface } from "../../data/interface/crud_interface";
import { AddressData } from "../../util/json_objects";
import { AddressBusinessModel } from "../model/address_business_model";

export class AddressService {
    constructor(private addressCrud: AddressCrudInterface) { }

    async getUserAddress(email: string): Promise<AddressBusinessModel | null> {
        return await this.addressCrud.read(email);
    }

    async updateUserAddress(email: string, addressData: AddressData): Promise<number> {
        let statusCode: number;
        if (
            addressData.firstName != undefined &&
            addressData.lastName != undefined &&
            addressData.country != undefined &&
            addressData.street != undefined &&
            addressData.houseNumber != undefined &&
            addressData.postalCode != undefined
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