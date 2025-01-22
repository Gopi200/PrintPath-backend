import { FieldPacket, RowDataPacket } from "mysql2";
import { pool } from "../../util/database";
import { AddressBusinessModel } from "../../business/model/address_business_model";
import { AddressSingleton } from "../../util/address_factory_singleton";
import { AddressData } from "../../util/json_objects";

/**
 * @author Dewin van Zaanen
 */
export class AddressDataModel {
    /**
     * @author Dewin van Zaanen
     */
    async getUserAddress(email: string): Promise<AddressBusinessModel | null> {
        let addressBusinessModel: AddressBusinessModel | null = null;
        try {
            const [result, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute(
                `
SELECT User.firstName, User.lastName, Country.name as country, Address.city, Address.street, Address.houseNumber, Address.postalCode
FROM Address
LEFT JOIN Country ON Address.Country_abbreviation=Country.abbreviation
LEFT JOIN User ON (User.shippingHouseNumber=Address.houseNumber AND User.shippingPostalCode=Address.postalCode)
WHERE User.email = ?;
`,
                [email]
            );

            const addressData: AddressData = result[0] as AddressData;
            addressBusinessModel = AddressSingleton.initializer().createAddressBusinessModel(addressData);
        } catch (error) {
            console.log(error);
        }

        return addressBusinessModel;
    }

    /**
     * @author Dewin van Zaanen
     */
    async updateUserAddres(email: string, addressData: AddressData): Promise<boolean> {
        let success: boolean = false;
        try {
            const [preresult, _prefield]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute(
                `
SELECT * FROM Address WHERE (houseNumber = ? AND postalCode = ?);
`,
                [addressData.houseNumber, addressData.postalCode]
            );

            if (preresult == undefined) {
                const [result, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().query(
                    `
INSERT INTO Address (Country_abbreviation, street, houseNumber, city, postalCode) VALUES ((SELECT abbreviation FROM Country WHERE name = ?), ?, ?, ?, ?);
UPDATE User SET firstName = ?, lastName = ?, shippingHouseNumber = ?, shippingPostalCode = ? WHERE email = ?;
`,
                    [
                        addressData.country, addressData.street, addressData.houseNumber, addressData.city, addressData.postalCode,
                        addressData.firstName, addressData.lastName, addressData.houseNumber, addressData.postalCode, email
                    ]
                );

                if (result[0].affectedRows > 0 || result[0].affectedRows > 0) {
                    success = true;
                }
            } else {
                const [result, _field]: [RowDataPacket[], FieldPacket[]] = await pool.promise().execute(
                    `
UPDATE User SET firstName = ?, lastName = ?, shippingHouseNumber = ?, shippingPostalCode = ? WHERE email = ?;
`,
                    [
                        addressData.firstName, addressData.lastName, addressData.houseNumber, addressData.postalCode, email
                    ]
                );

                if (result != undefined) {
                    success = true;
                }
            }
        } catch (error) {
            console.log(error);
        }

        return success;
    }
}