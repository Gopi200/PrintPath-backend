import express from 'express';
import { business } from './business/service/ServiceFoo';
import * as foo from './controllers/foocontroller';
import { crudInterface } from './data/Interface/crudInterface';
import { MysqlCrudInterface } from './data/Interface/mysqlcrudinterface';
import { CarouselController } from './controllers/carousel_controller';
import { CarouselBusinessService } from './business/service/carousel_business_service';
import { CarouselDataInterface } from './data/Interface/carousel_data_interface';
import { CarouselDataModel } from './data/models/carousel_data_model';
import { settingsController } from './controllers/settings_controller';
import { SettingsBusinessService } from './business/service/settings_business_service';
import { MysqlCrudSettingsInterface } from './data/models/Interface/settings_data_interface';
import { settingsInterface } from './data/models/Interface/settingsinterface';

const app = express(); //creates an express application. Exported from express module.

app.use(function (req, res, next) {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:8080');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
  res.setHeader('Access-Control-Allow-Credentials', "true");
  next();});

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

app.get("/foo/:id", (req, res) => {
  //TODO: het aanmaken van deze objecten moet je niet bij elke request doen. Oplossing is om een singleton te gebruiken.
  let mysql:crudInterface = new MysqlCrudInterface();
  let fooService:business.ServiceFoo = new business.ServiceFoo(mysql);
  let fooController: foo.FooController = new foo.FooController(fooService);
  fooController.getFooById(req, res);
});

app.get("/carousel", (req:express.Request, res:express.Response) => {
  const carouselDataModel:CarouselDataModel = new CarouselDataModel();
  const carouselDataInterface:CarouselDataInterface = new CarouselDataInterface(carouselDataModel);
  const carouselBusinessService:CarouselBusinessService = new CarouselBusinessService(carouselDataInterface);
  const carouselController:CarouselController = new CarouselController(carouselBusinessService);
  carouselController.getProjects(req, res);
});

app.get("/settings/:userID/description", (req, res) => {
  let mysql: settingsInterface = new MysqlCrudSettingsInterface(); // maak een nieuwe instantie van de mysql interface.
  let ServiceSettings: SettingsBusinessService = new SettingsBusinessService(mysql); // maak een nieuwe instantie van de settingsBusinessService.
  let settingscontroller = new settingsController(ServiceSettings); // maak een nieuwe instantie van de settingsController.

  let email = req.params.userID; // haal de email uit de request parameters.
  settingscontroller.GetDescriptionByUser(email, req, res).then((result) => {
  });
})

app.post("/settings/:userID/description", (req, res) => {
  let mysql: settingsInterface = new MysqlCrudSettingsInterface(); // maak een nieuwe instantie van de mysql interface.
  let ServiceSettings: SettingsBusinessService = new SettingsBusinessService(mysql); // maak een nieuwe instantie van de settingsBusinessService.
  let settingscontroller = new settingsController(ServiceSettings); // maak een nieuwe instantie van de settingsController.

  const email = req.params.userID
  const description = req.body.description
  settingscontroller.updateDescription(email, description, req, res).then((result) =>{
  })
})

// set port, listen for requests
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});
