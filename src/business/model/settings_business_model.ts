export class settingsDescriptionBusiness {
    constructor(
        public description: string,
    ) {
    }
}

export class postDescriptionBusiness {
    constructor(
        public description: string,
        public username: string
    ) {
    }
}

export class updateDescriptionBusiness {
    constructor(
        public succes: boolean
    ){}
}
