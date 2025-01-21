/**
 * Interface for Projects as received from the database.
 * @author Denny Ye
 */
export interface Projects {
    username:String;
    createdAt:Number;
    description:String;
    name:String;
    frontImagePath:String;
}

/**
 * Carousel business model class
 * @author Denny Ye
 */
export class CarouselBusinessModel {
    public username:String;
    public createdAt:Number;
    public description:String;
    public name:String;
    public frontImagePath:String;
    /**
     * Creates an object of the carousel business model class.
     * @param username The username of the project creator.
     * @param createdAt Timestamp at which the project was created.
     * @param description The description of the project.
     * @param name The project name
     * @param frontImagePath The image thumbnail path.
     */
    public constructor(username:String, createdAt:Number, description:String, name:String, frontImagePath:String) {
        this.username = username;
        this.createdAt = createdAt;
        this.description = description;
        this.name = name;
        this. frontImagePath = frontImagePath;
    }
}