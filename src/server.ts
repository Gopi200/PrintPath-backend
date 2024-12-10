import express from 'express';
import { LoginService } from './business/service/login_service'
import * as foo from './controllers/login_controller';
import { UserCrud } from './data/interface/user_crud';
import { CountriesCrudInterface, UserCrudInterface } from './data/interface/crudInterface';
import { CountriesController } from './controllers/countries_controller';
import { CountriesService } from './business/service/countries_service';
import { CountriesCrud } from './data/interface/countries_crud';
import { RegisterCrud } from './data/interface/register_crud';
import { RegisterService } from './business/service/register_service';
import { RegisterController } from './controllers/register_controller';

const app = express();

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
  loginController.getUserCredentials(req, res);
});

// TODO: Add comments to all newly made functions.
app.get("/countries", (req, res) => {
  const countryCrud: CountriesCrudInterface = new CountriesCrud();
  const countryService: CountriesService = new CountriesService(countryCrud);
  const countriesController: CountriesController = new CountriesController(countryService);
  countriesController.getCountryNames(req, res);
});

app.post("/user/register", (req, res) => {
  const registerCrud: RegisterCrud = new RegisterCrud();
  const registerService: RegisterService = new RegisterService(registerCrud);
  const registerController: RegisterController = new RegisterController(registerService);
  registerController.createUser(req, res);
});

// set port, listen for requests
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});
