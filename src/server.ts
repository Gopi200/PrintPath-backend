import express from 'express';
import { business } from './business/service/LoginService'
import * as foo from './controllers/LoginController';
import { LoginCRUD } from './data/interface/LoginCRUD';
import { CountriesCrudInterface } from './data/interface/crudInterface';
import { CountriesController } from './controllers/countries_controller';
import { CountriesService } from './business/service/countries_service';
import { CountriesCrud } from './data/interface/countries_crud';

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
    {"Reply":"Hello world!"}
  );
});

app.post("/login", (req, res) => {
  //TODO: het aanmaken van deze objecten moet je niet bij elke request doen. Oplossing is om een singleton te gebruiken.
  console.log(JSON.stringify(req.body)); // TODO remove line.
  // let mysql: crudInterface = new MysqlCrudInterface(); // TODO Make crudInterface flexible enough to be able to be used by LoginCRUD.
  let mysql: LoginCRUD = new LoginCRUD();
  let loginService: business.LoginService = new business.LoginService(mysql);
  let loginController: foo.LoginController = new foo.LoginController(loginService);
  loginController.getUserCredentials(req, res);
});

// TODO: Add comments to all newly made functions.
app.get("/countries", (req, res) => {
  const countryCrud: CountriesCrudInterface = new CountriesCrud();
  const countryService: CountriesService = new CountriesService(countryCrud);
  const countriesController: CountriesController = new CountriesController(countryService);
  countriesController.getCountryNames(req, res);
});

// set port, listen for requests
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});
