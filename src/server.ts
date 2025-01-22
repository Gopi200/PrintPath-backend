import express from 'express';
import * as faq from "./controllers/faqController";
import { CountriesCrudInterface, faqCrudInterface, settingsInterface, UserCrudInterface, AddressCrudInterface } from './data/interface/crud_interface';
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
import { projectRouter } from "./project_router";
import { ImageController } from "./controllers/image_controller";
import { ImageBusinessService } from "./business/service/image_service";
import { ImageDataInterface } from "./data/interface/image_data_interface";
import { ImageDataModel } from "./data/model/image_data_model";
import { SettingsCrud } from './data/interface/settings_data_interface';
import { SettingsBusinessService } from './business/service/settings_business_service';
import { settingsController } from './controllers/settings_controller';
import { ShoppingCartDataModel } from './data/model/shoppingcart_data_model';
import { ShoppingCartDataInterface } from './data/interface/shoppingcart_data_interface';
import { ShoppingCartBusinessService } from './business/service/shoppingcart_business_service';
import { ShoppingCartController } from './controllers/shoppingcart_controller';
import { NotificationController } from './controllers/notification_controller';
import { NotificationBusinessService } from './business/service/notification_business_service';
import { NotificationDataModel } from './data/model/notification_data_model';
import { AdminLoginController } from './controllers/adminlogin_controller';
import { ServiceFaq } from './business/service/serviceFaq';
import { NotificationSQLCrud } from './data/interface/notification_sql_crud';
import { FaqCrud } from './data/interface/mysqlcrudinterface';
import { AddressCrud } from './data/interface/address_crud_interface';
import { AddressService } from './business/service/address_business_service';
import { AddressController } from './controllers/address_controller';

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

/**
 * @author Robin Walthuis
 */
app.use("/projects", projectRouter);

/**
 * endpoint om de ongelezen notificaties van een specifieke gebruiker te tellen
 * @author Melissa
 */
app.get("/notification-count", (req, res) => {
  new NotificationController(
    new NotificationBusinessService(
      new NotificationSQLCrud(new NotificationDataModel)
    )
  ).countNotifications(req, res);
});

/**
 * @author Bart Nieman
 */
app.post("/admin/login", async (req, res) => {
  let adminLoginController: AdminLoginController = new AdminLoginController();
  adminLoginController.getAdminLoginByUserController(req, res);
});

app.get("/images/:username", (req: express.Request, res: express.Response) => {
  new ImageController(
    new ImageBusinessService(new ImageDataInterface(new ImageDataModel()))
  ).getImage(req, res);
});

app.post("/images", (req: express.Request, res: express.Response) => {
  new ImageController(
    new ImageBusinessService(new ImageDataInterface(new ImageDataModel()))
  ).createImage(req, res);
});

/**
 * @author Robin Walthuis
 */
app.get("/images/project/:imageID", (req: express.Request, res: express.Response) => {
  new ImageController(
    new ImageBusinessService(new ImageDataInterface(new ImageDataModel()))
  ).getProjectImage(req, res);
});

/**
 * @author Robin Walthuis
 */
app.post("/images/project", (req: express.Request, res: express.Response) => {
  new ImageController(
    new ImageBusinessService(new ImageDataInterface(new ImageDataModel()))
  ).createProjectImage(req, res);
})

/**
 * @author Bart Nieman
 */
app.get("/user/:username/description", (req, res) => {
  let mysql: settingsInterface = new SettingsCrud(); // maak een nieuwe instantie van de mysql interface.
  let ServiceSettings: SettingsBusinessService = new SettingsBusinessService(mysql); // maak een nieuwe instantie van de settingsBusinessService.
  let settingscontroller = new settingsController(ServiceSettings); // maak een nieuwe instantie van de settingsController.

  settingscontroller.GetDescriptionByUser(req, res);
});

/**
 * @author Bart Nieman
 */
app.post("/user/description", (req, res) => {
  let mysql: settingsInterface = new SettingsCrud(); // maak een nieuwe instantie van de mysql interface.
  let ServiceSettings: SettingsBusinessService = new SettingsBusinessService(mysql); // maak een nieuwe instantie van de settingsBusinessService.
  let settingscontroller = new settingsController(ServiceSettings); // maak een nieuwe instantie van de settingsController.

  settingscontroller.updateDescription(req, res).then((result) => {
  });
});

app.post("/lkprofilepicture", (req, res) => {
  let mysql: settingsInterface = new SettingsCrud();
  let ServiceSettings: SettingsBusinessService = new SettingsBusinessService(mysql); // maak een nieuwe instantie van de settingsBusinessService.
  let settingscontroller = new settingsController(ServiceSettings);
  settingscontroller.updateProfilePicture(req.body.path, req.body.email, req, res)
});

app.get("/user/address", (req, res) => {
  const addressCrud: AddressCrudInterface = new AddressCrud();
  const addressService: AddressService = new AddressService(addressCrud);
  const addressController: AddressController = new AddressController(addressService);
  addressController.getUserAddress(req, res);
});

app.patch("/user/address", (req, res) => {
  const addressCrud: AddressCrudInterface = new AddressCrud();
  const addressService: AddressService = new AddressService(addressCrud);
  const addressController: AddressController = new AddressController(addressService);
  addressController.updateUserAddress(req, res);
});

/**
 * De endpoint voor alle Faq vragen ophalen
 * @author Melissa
 */
app.get("/faqs", (req, res) => {// req is wat je binnenkrijgt.

  let mysql: faqCrudInterface = new FaqCrud();     //maak een nieuwe instance van het crudInterface class
  let faqService: ServiceFaq = new ServiceFaq(mysql);    //maak een nieuwe instance van de Service class
  let faqController: faq.faqController = new faq.faqController(faqService);   // maak een nieuwe instance van de faqcontroller class
  faqController.getFaqs(req, res);    //roep de functie getFaqs aan. Deze functie heeft alle hiervoor aangeroepen objecten nodig

});
/**
 * De endpoint voor een specifieke vraag ophalen
 * @author Melissa
 */
app.get("/question/:question", (req, res) => {
  let mysql: faqCrudInterface = new FaqCrud();
  let faqService: ServiceFaq = new ServiceFaq(mysql);
  let faqController: faq.faqController = new faq.faqController(faqService);
  faqController.getQuestionById(req, res);
});

/**
 * endpoint voor het aanpassen van een vraag
 * @author Melissa
 */
app.put("/faq", (req, res) => {
  let mysql: faqCrudInterface = new FaqCrud();
  let faqService: ServiceFaq = new ServiceFaq(mysql);
  let faqController: faq.faqController = new faq.faqController(faqService);
  faqController.editQuestion(req, res);
});
/**
 * endpoint voor alle vragen binnen een topic ophalen
 * @author Melissa
 */
app.get("/topic/:topic", (req, res) => {
  let mysql: faqCrudInterface = new FaqCrud();
  let faqService: ServiceFaq = new ServiceFaq(mysql);
  let faqController: faq.faqController = new faq.faqController(faqService);
  faqController.getFaqsByTopic(req, res);
});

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
/**
 * Endpoint for retrieving projects for in a carousel.
 * @author Denny Ye
 */
app.get("/carousel", (req: express.Request, res: express.Response) => {
  const carouselDataModel: CarouselDataModel = new CarouselDataModel();
  const carouselDataInterface: CarouselDataInterface = new CarouselDataInterface(carouselDataModel);
  const carouselBusinessService: CarouselBusinessService = new CarouselBusinessService(carouselDataInterface);
  const carouselController: CarouselController = new CarouselController(carouselBusinessService);
  carouselController.getProjects(req, res);
});
/**
 * Endpoint for retrieving products for in a user's shopping cart.
 * @author Denny Ye
 */
app.get("/shoppingcart", (req: express.Request, res: express.Response) => {
  const shoppingCartDataModel: ShoppingCartDataModel = new ShoppingCartDataModel();
  const shoppingCartDataInterface: ShoppingCartDataInterface = new ShoppingCartDataInterface(shoppingCartDataModel);
  const shoppingCartBusinessService: ShoppingCartBusinessService = new ShoppingCartBusinessService(shoppingCartDataInterface);
  const shoppingCartController: ShoppingCartController = new ShoppingCartController(shoppingCartBusinessService);
  shoppingCartController.getShoppingCartProducts(req, res);
})
/**
 * Endpoint for deleting a product for in a user's shopping cart.
 * @author Denny Ye
 */
app.delete("/shoppingcart/:project_tier_created_at/:project_tier_project_created_at", (req: express.Request, res: express.Response) => {
  const shoppingCartDataModel: ShoppingCartDataModel = new ShoppingCartDataModel();
  const shoppingCartDataInterface: ShoppingCartDataInterface = new ShoppingCartDataInterface(shoppingCartDataModel);
  const shoppingCartBusinessService: ShoppingCartBusinessService = new ShoppingCartBusinessService(shoppingCartDataInterface);
  const shoppingCartController: ShoppingCartController = new ShoppingCartController(shoppingCartBusinessService);
  shoppingCartController.deleteShoppingCartProduct(req, res);
})
/**
 * Endpoint for updating a product amount in the user's shopping cart.
 * @author Denny Ye
 */
app.patch("/shoppingcart", (req: express.Request, res: express.Response) => {
  const shoppingCartDataModel: ShoppingCartDataModel = new ShoppingCartDataModel();
  const shoppingCartDataInterface: ShoppingCartDataInterface = new ShoppingCartDataInterface(shoppingCartDataModel);
  const shoppingCartBusinessService: ShoppingCartBusinessService = new ShoppingCartBusinessService(shoppingCartDataInterface);
  const shoppingCartController: ShoppingCartController = new ShoppingCartController(shoppingCartBusinessService);
  shoppingCartController.updateShoppingCartAmount(req, res);
})
/**
 * Endpoint for appending a product to the user's shopping cart.
 * @author Denny Ye
 */
app.post("/shoppingcart", (req: express.Request, res: express.Response) => {
  const shoppingCartDataModel: ShoppingCartDataModel = new ShoppingCartDataModel();
  const shoppingCartDataInterface: ShoppingCartDataInterface = new ShoppingCartDataInterface(shoppingCartDataModel);
  const shoppingCartBusinessService: ShoppingCartBusinessService = new ShoppingCartBusinessService(shoppingCartDataInterface);
  const shoppingCartController: ShoppingCartController = new ShoppingCartController(shoppingCartBusinessService);
  shoppingCartController.addToShoppingCart(req, res);
})

app.get("/notifications", (req, res) => {
  new NotificationController(
    new NotificationBusinessService(
      new NotificationSQLCrud(new NotificationDataModel)
    )
  ).getNotifications(req, res, false);
});

app.get("/notifications/archived", (req, res) => {
  new NotificationController(
    new NotificationBusinessService(
      new NotificationSQLCrud(new NotificationDataModel)
    )
  ).getNotifications(req, res, true);
})

app.patch("/notification/:type", (req, res) => {
  new NotificationController(
    new NotificationBusinessService(
      new NotificationSQLCrud(new NotificationDataModel)
    )
  ).updateNotification(req, res);
});

// set port, listen for requests
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});