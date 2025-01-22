import { Request, Response } from "express";
import { UserController } from "./user_controller";
import { AddressService } from "../business/service/address_business_service";
import { AddressBusinessModel } from "../business/model/address_business_model";
import { AddressData } from "../util/json_objects";

/**
 * @author Dewin van Zaanen
 */
export class AddressController {
    constructor(private addressService: AddressService) { }

    /**
     * @author Dewin van Zaanen
     */
    async getUserAddress(req: Request, res: Response): Promise<void> {
        try {
            const email: string | null = UserController.initializer().checkAuthorization(req.headers);
            if (email != null) {
                const addressBusinessModel: AddressBusinessModel | null = await this.addressService.getUserAddress(email);
                if (addressBusinessModel != null) {
                    res.status(200).json(addressBusinessModel.getAsAddressData());
                } else {
                    res.sendStatus(404);
                }
            } else {
                res.sendStatus(401);
            }
        } catch {
            res.sendStatus(500);
        }
    }

    /**
     * @author Dewin van Zaanen
     */
    async updateUserAddress(req: Request, res: Response): Promise<void> {
        try {
            const email: string | null = UserController.initializer().checkAuthorization(req.headers);
            if (email != null) {
                const statusCode: number = await this.addressService.updateUserAddress(email, req.body as AddressData);
                res.sendStatus(statusCode);
            } else {
                res.send(401);
            }
        } catch {
            res.sendStatus(500);
        }
    }
}