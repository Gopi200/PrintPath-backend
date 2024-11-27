import * as express from 'express';
import fs from 'fs';
import path from 'path';

export class ImageController {
    public constructor() { }


    public async postImage(req: express.Request, res: express.Response) {
        let data: Buffer[] = [];
        await this.checkImageFolder();
        // Krijgt de data van de request en slaat het op in een buffer.
        req.on('data', chunk => {
            data.push(chunk);
        });
        // Wanneer de request klaar is met data sturen. sla de data op en stuur een response terug.
        req.on('end', () => {
            let buffer = Buffer.concat(data);
            let fileName = Date.now() + '.jpg';
            let filePath = path.join(__dirname, '../../images/', fileName); // pad om de image op te slaan.
            fs.writeFile(filePath, buffer, (err) => {
                if (err) {
                    console.error("Error bij het schrijven van de foto", err);
                    res.status(500).send("Er is iets fout gegaan bij het opslaan van de foto");
                } else {
                    res.status(200).send({
                        "message": "Foto is succesvol opgeslagen",
                        "filePath": 'localhost:4001/images/' + fileName
                    });
                }
            });


        });
    }

    public async getImage(req: express.Request, res: express.Response) {
        let imageID = req.params.imageID;
        await this.checkImageFolder();

        // Check of er een imageID is meegegeven.
        if (!imageID) {
            res.status(400).send("Geen imageID gevonden");
            return;
        }

        // Checkt of de image bestaat.
        if (fs.existsSync("images/" + imageID)) {
            res.sendFile(path.join(__dirname, "../../images", imageID));
        }
        // Als de image niet bestaat stuur een 404 response.
        else {
            res.status(404).send("Image niet gevonden");
        }
    }

    // Checkt of de folder images bestaat. Zo niet, maakt hem aan
    private async checkImageFolder(): Promise<void> {
        if (!fs.existsSync("images")) {
            console.log("Folder bestaat niet. Word aangemaakt.");
            fs.mkdirSync("images"); // Maakt de folder images aan.
        }
    }

}


