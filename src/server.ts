import express from 'express';
import { CountriesCrudInterface, settingsInterface, UserCrudInterface } from './data/interface/crud_interface';
import { CountriesController } from './controllers/countries_controller';
import { CountriesService } from './business/service/countries_business_service';
import { CountriesCrud } from './data/interface/countries_crud';
import { UserController } from './controllers/user_controller';
import { UserService } from './business/service/user_business_service';
import { UserCrud } from './data/interface/user_data_interface';
import { ContactController } from './controllers/contact_controller';
import { ContactBusinessService } from './business/service/contact_business_service';
import { ContactSQLCrud } from './data/interface/contact_sql_crud';
import { ContactDataModel } from './data/model/contact_data_model';
import { CarouselController } from './controllers/carousel_controller';
import { CarouselBusinessService } from './business/service/carousel_business_service';
import { CarouselDataInterface } from './data/interface/carousel_data_interface';
import { CarouselDataModel } from './data/model/carousel_data_model';
import { settingsController } from './controllers/settings_controller';
import { SettingsBusinessService } from './business/service/settings_business_service';
import { SettingsCrud } from './data/interface/settings_data_interface';
import { projectRouter } from "./project_router";
import { ShoppingCartDataInterface } from './data/interface/shoppingcart_data_interface';
import { ShoppingCartDataModel } from './data/model/shoppingcart_data_model';
import { ShoppingCartBusinessService } from './business/service/shoppingcart_business_service';
import { ShoppingCartController } from './controllers/shoppingcart_controller';

const app = express(); //creates an express application. Exported from express module.

app.use(function (req, res, next) {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:8080');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type,Authorization');
  res.setHeader('Access-Control-Allow-Credentials', "true");
  next();
});

// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

app.use("/projects", projectRouter);

app.post("/user/login", (req, res) => {
  const userCrud: UserCrudInterface = new UserCrud();
  const userService: UserService = new UserService(userCrud);
  UserController.initializer(userService).checkUserCredentials(req, res);
});

app.get("/countries", (req, res) => {
  const countryCrud: CountriesCrudInterface = new CountriesCrud();
  const countryService: CountriesService = new CountriesService(countryCrud);
  const countriesController: CountriesController = new CountriesController(countryService);
  countriesController.getCountryNames(req, res);
});

app.post("/user/register", (req, res) => {
  const userCrud: UserCrudInterface = new UserCrud();
  const userService: UserService = new UserService(userCrud);
  UserController.initializer(userService).createUser(req, res);
});

app.get("/contact/prefill", (req, res) => {
  new ContactController(
    new ContactBusinessService(
      new ContactSQLCrud(new ContactDataModel)
    )
  ).getPrefillData(req, res);
});

app.post("/contact", (req, res) => {
  new ContactController(
    new ContactBusinessService(
      new ContactSQLCrud(new ContactDataModel)
    )
  ).sendQuestion(req, res);
})

app.get("/carousel", (req: express.Request, res: express.Response) => {
  const carouselDataModel: CarouselDataModel = new CarouselDataModel();
  const carouselDataInterface: CarouselDataInterface = new CarouselDataInterface(carouselDataModel);
  const carouselBusinessService: CarouselBusinessService = new CarouselBusinessService(carouselDataInterface);
  const carouselController: CarouselController = new CarouselController(carouselBusinessService);
  carouselController.getProjects(req, res);
});

app.get("/settings/:userID/description", (req, res) => {
  let mysql: settingsInterface = new SettingsCrud(); // maak een nieuwe instantie van de mysql interface.
  let ServiceSettings: SettingsBusinessService = new SettingsBusinessService(mysql); // maak een nieuwe instantie van de settingsBusinessService.
  let settingscontroller = new settingsController(ServiceSettings); // maak een nieuwe instantie van de settingsController.

  let email = req.params.userID; // haal de email uit de request parameters.
  settingscontroller.GetDescriptionByUser(email, req, res);
})

app.post("/settings/:userID/description", (req, res) => {
  let mysql: settingsInterface = new SettingsCrud(); // maak een nieuwe instantie van de mysql interface.
  let ServiceSettings: SettingsBusinessService = new SettingsBusinessService(mysql); // maak een nieuwe instantie van de settingsBusinessService.
  let settingscontroller = new settingsController(ServiceSettings); // maak een nieuwe instantie van de settingsController.

  const email = req.params.userID
  const description = req.body.description
  settingscontroller.updateDescription(email, description, req, res);
})

app.get("/settings/:userID/description", (req, res) => {
  let mysql: settingsInterface = new SettingsCrud(); // maak een nieuwe instantie van de mysql interface.
  let ServiceSettings: SettingsBusinessService = new SettingsBusinessService(mysql); // maak een nieuwe instantie van de settingsBusinessService.
  let settingscontroller = new settingsController(ServiceSettings); // maak een nieuwe instantie van de settingsController.

  let email = req.params.userID; // haal de email uit de request parameters.
  settingscontroller.GetDescriptionByUser(email, req, res);
})

app.post("/settings/:userID/description", (req, res) => {
  let mysql: settingsInterface = new SettingsCrud(); // maak een nieuwe instantie van de mysql interface.
  let ServiceSettings: SettingsBusinessService = new SettingsBusinessService(mysql); // maak een nieuwe instantie van de settingsBusinessService.
  let settingscontroller = new settingsController(ServiceSettings); // maak een nieuwe instantie van de settingsController.

  const email = req.params.userID
  const description = req.body.description
  settingscontroller.updateDescription(email, description, req, res);
})

app.get("/shoppingcart/:useremail", (req: express.Request, res: express.Response) => {
  const shoppingCartDataModel: ShoppingCartDataModel = new ShoppingCartDataModel();
  const shoppingCartDataInterface: ShoppingCartDataInterface = new ShoppingCartDataInterface(shoppingCartDataModel);
  const shoppingCartBusinessService: ShoppingCartBusinessService = new ShoppingCartBusinessService(shoppingCartDataInterface);
  const shoppingCartController: ShoppingCartController = new ShoppingCartController(shoppingCartBusinessService);
  shoppingCartController.getShoppingCartProducts(req, res);
})

app.delete("/shoppingcart/:useremail/:project_tier_created_at/:project_tier_project_created_at", (req: express.Request, res: express.Response) => {
  const shoppingCartDataModel: ShoppingCartDataModel = new ShoppingCartDataModel();
  const shoppingCartDataInterface: ShoppingCartDataInterface = new ShoppingCartDataInterface(shoppingCartDataModel);
  const shoppingCartBusinessService: ShoppingCartBusinessService = new ShoppingCartBusinessService(shoppingCartDataInterface);
  const shoppingCartController: ShoppingCartController = new ShoppingCartController(shoppingCartBusinessService);
  shoppingCartController.deleteShoppingCartProduct(req, res);
})

app.patch("/shoppingcart/:useremail", (req: express.Request, res: express.Response) => {
  const shoppingCartDataModel: ShoppingCartDataModel = new ShoppingCartDataModel();
  const shoppingCartDataInterface: ShoppingCartDataInterface = new ShoppingCartDataInterface(shoppingCartDataModel);
  const shoppingCartBusinessService: ShoppingCartBusinessService = new ShoppingCartBusinessService(shoppingCartDataInterface);
  const shoppingCartController: ShoppingCartController = new ShoppingCartController(shoppingCartBusinessService);
  shoppingCartController.updateShoppingCartAmount(req, res);
})
// set port, listen for requests
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});
