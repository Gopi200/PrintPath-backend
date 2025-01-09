
export interface Projects {
    username:String;
    createdAt:Number;
    description:String;
    name:String;
    frontImagePath:String;
}

export class CarouselBusinessModel {
    public username:String;
    public createdAt:Number;
    public description:String;
    public name:String;
    public frontImagePath:String;
    public constructor(username:String, createdAt:Number, description:String, name:String, frontImagePath:String) {
        this.username = username;
        this.createdAt = createdAt;
        this.description = description;
        this.name = name;
        this. frontImagePath = frontImagePath;
    }
}