import { pool } from "../../util/database";
import { ContactPrefillData } from "../../util/JSONObjects";
import { ContactPrefillModel } from "../../business/model/contact_prefill_business_model";
import { RowDataPacket } from "mysql2";

function createContactPrefillModel(contactPrefillData: ContactPrefillData): ContactPrefillModel {
    return new ContactPrefillModel(
        contactPrefillData.name,
        contactPrefillData.email
    );
}

export class ContactDataModel {
    public async getPrefillData(
        userEmail: string
    ): Promise<ContactPrefillModel | null> {
        try {
            const [rows] = await pool.promise().execute<RowDataPacket[]>(
                `
                SELECT
                    CONCAT_WS(' ', User.firstName, User.lastName) AS 'name',
                    User.email
                FROM
                    User
                WHERE
                    User.email = ?
                `,
                [userEmail]
            );
            return createContactPrefillModel(rows[0] as ContactPrefillData);
        } catch (err) {
            console.log(err);
        }

        return null;
    }
}