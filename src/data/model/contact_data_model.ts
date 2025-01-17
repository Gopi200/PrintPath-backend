import { pool } from "../../util/database";
import { ContactPrefillData } from "../../util/json_objects";
import { ContactPrefillModel } from "../../business/model/contact_prefill_business_model";
import { OkPacket, RowDataPacket } from "mysql2";

/**
 * Function to create a new contact prefill model
 *
 * @author Jordy Mol
 * @param contactPrefillData Data used to create the contact prefill model
 * @returns { ContactPrefillModel }
 */
function createContactPrefillModel(contactPrefillData: ContactPrefillData): ContactPrefillModel {
    return new ContactPrefillModel(
        contactPrefillData.name,
        contactPrefillData.email
    );
}

/**
 * Contact data model class
 *
 * @author Jordy Mol
 */
export class ContactDataModel {
    /**
     * Get prefill data for contact form from database
     *
     * @author Jordy Mol
     * @param userEmail Email of the user to get the prefill data from
     * @returns { Promise<ContactPrefillModel | null> }
     */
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

    /**
     * Inserts question into the database
     *
     * @author Jordy Mol
     * @param name Name of the person
     * @param email Email of the person
     * @param question Question of the person
     * @returns { Promise<void> }
     */
    public async sendQuestion(
        name: string,
        email: string,
        question: string
    ): Promise<void> {
        try {
            pool.promise().execute<OkPacket>(
                "INSERT INTO `Question` (`name`, `email`, `question`) VALUES (?, ?, ?);",
                [name, email, question]
            );
        } catch (err) {
            console.log(err);
        }

    }
}