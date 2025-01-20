import express from 'express';
import { businessFaq } from './business/service/serviceFaq';
import * as faq from "./controllers/faqController";
import { FaqCrud } from './data/interface/mysqlcrudinterface';
import { NotificationController } from './controllers/notification_controller';
import { NotificationBusinessService } from './business/service/notification_business_service';
import { NotificationSQLCrud } from './data/interface/notification_sql_crud';
import { NotificationDataModel } from './data/model/notification_data_model';
import { CarouselController } from './controllers/carousel_controller';
import { CarouselBusinessService } from './business/service/carousel_business_service';
import { CarouselDataInterface } from './data/interface/carousel_data_interface';
import { CarouselDataModel } from './data/model/carousel_data_model';
import { CountriesCrudInterface, faqCrudInterface, UserCrudInterface } from './data/interface/crud_interface';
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
import { projectRouter } from "./project_router";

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

app.get("/notifications", (req, res) => {
  new NotificationController(
    new NotificationBusinessService(
      new NotificationSQLCrud(new NotificationDataModel)
    )
  ).getNotifications(req, res);
});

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
app.get("/faqs", (req, res) => {

  let mysql: faqCrudInterface = new FaqCrud();
  let faqService: businessFaq.ServiceFaq = new businessFaq.ServiceFaq(mysql);
  let faqController: faq.faqController = new faq.faqController(faqService);
  faqController.getFaqs(req, res);

});

app.get("/topic/:topic", (req, res) => {
  let mysql: faqCrudInterface = new FaqCrud();
  let faqService: businessFaq.ServiceFaq = new businessFaq.ServiceFaq(mysql);
  let faqController: faq.faqController = new faq.faqController(faqService);
  faqController.getFaqsByTopic(req, res);
})

// set port, listen for requests
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});
