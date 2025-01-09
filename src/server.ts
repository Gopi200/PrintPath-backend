import express from 'express';
import { LoginService } from './business/service/login_service'
import * as foo from './controllers/login_controller';
import { UserCrud } from './data/interface/user_crud';
import { CountriesCrudInterface, UserCrudInterface } from './data/interface/crud_interface';
import { CountriesController } from './controllers/countries_controller';
import { CountriesService } from './business/service/countries_service';
import { CountriesCrud } from './data/interface/countries_crud';
import { RegisterService } from './business/service/register_service';
import { RegisterController } from './controllers/register_controller';
import { CarouselController } from './controllers/carousel_controller';
import { CarouselBusinessService } from './business/service/carousel_business_service';
import { CarouselDataInterface } from './data/interface/carousel_data_interface';
import { CarouselDataModel } from './data/model/carousel_data_model';

const app = express(); //creates an express application. Exported from express module.

app.use(function (req, res, next) {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:8080');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
  res.setHeader('Access-Control-Allow-Credentials', "true");
  next();
});

// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

// simple route
app.get("/", (req, res) => {
  res.status(200).json(
    { "Reply": "Hello world!" }
  );
});

app.post("/user/login", (req, res) => {
  //TODO: het aanmaken van deze objecten moet je niet bij elke request doen. Oplossing is om een singleton te gebruiken.
  const userCrud: UserCrudInterface = new UserCrud();
  const loginService: LoginService = new LoginService(userCrud);
  const loginController: foo.LoginController = new foo.LoginController(loginService);
  loginController.checkUserCredentials(req, res);
});

// TODO: Add comments to all newly made functions.
app.get("/countries", (req, res) => {
  const countryCrud: CountriesCrudInterface = new CountriesCrud();
  const countryService: CountriesService = new CountriesService(countryCrud);
  const countriesController: CountriesController = new CountriesController(countryService);
  countriesController.getCountryNames(req, res);
});

app.post("/user/register", (req, res) => {
  const registerCrud: UserCrudInterface = new UserCrud();
  const registerService: RegisterService = new RegisterService(registerCrud);
  const registerController: RegisterController = new RegisterController(registerService);
  registerController.createUser(req, res);
});

app.get("/carousel", (req: express.Request, res: express.Response) => {
  const carouselDataModel: CarouselDataModel = new CarouselDataModel();
  const carouselDataInterface: CarouselDataInterface = new CarouselDataInterface(carouselDataModel);
  const carouselBusinessService: CarouselBusinessService = new CarouselBusinessService(carouselDataInterface);
  const carouselController: CarouselController = new CarouselController(carouselBusinessService);
  carouselController.getProjects(req, res);
});

// set port, listen for requests
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});
