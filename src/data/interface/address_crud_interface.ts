import { AddressDataModel } from "../model/address_data_model";
import { AddressCrudInterface } from "./crud_interface";
import { AddressBusinessModel } from "../../business/model/address_business_model";
import { AddressData } from "../../util/json_objects";

export class AddressCrud implements AddressCrudInterface {
    private addressDataModel: AddressDataModel;

    constructor() {
        this.addressDataModel = new AddressDataModel();
    }

    create(): Promise<void> {
        throw new Error("Method not implemented.");
    }

    async read(email: string): Promise<AddressBusinessModel | null> {
        return await this.addressDataModel.getUserAddress(email);
    }

    async update(email: string, addressData: AddressData): Promise<boolean> {
        return await this.addressDataModel.updateUserAddres(email, addressData);
    }

    delete(): Promise<void> {
        throw new Error("Method not implemented.");
    }
}