import express from 'express';
import { business } from './business/service/ServiceFoo';
import { businessFaq } from './business/service/serviceFaq';
import * as foo from './controllers/foocontroller';
import * as faq from "./controllers/faqController";
import { crudInterface } from './data/Interface/crudInterface';
import { MysqlCrudInterface } from './data/Interface/mysqlcrudinterface';
import { NotificationController } from './controllers/notification_controller';
import { NotificationBusinessService } from './business/service/notification_business_service';
import { NotificationSQLCrud } from './data/Interface/notification_sql_crud';
import { NotificationDataModel } from './data/models/notification_data_model';
import { CarouselController } from './controllers/carousel_controller';
import { CarouselBusinessService } from './business/service/carousel_business_service';
import { CarouselDataInterface } from './data/Interface/carousel_data_interface';
import { CarouselDataModel } from './data/models/carousel_data_model';
import { pool } from './util/database';

const app = express(); //creates an express application. Exported from express module.

app.use(function (req, res, next) {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:8080');
  res.setHeader('Access-Control-Allow-Origin', 'http://127.0.0.1:8080');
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

app.get("/foo/:id", (req, res) => {
  //TODO: het aanmaken van deze objecten moet je niet bij elke request doen. Oplossing is om een singleton te gebruiken.
  let mysql: crudInterface = new MysqlCrudInterface();
  let fooService: business.ServiceFoo = new business.ServiceFoo(mysql);
  let fooController: foo.FooController = new foo.FooController(fooService);
  fooController.getFooById(req, res);
});

app.get("/notifications", (req, res) => {
  new NotificationController(
    new NotificationBusinessService(
      new NotificationSQLCrud(new NotificationDataModel)
    )
  ).getNotifications(req, res);
});
/**
 * @author Melissa
 */
app.get("/notificationCount", (req, res) => {
  new NotificationController(
    new NotificationBusinessService(
      new NotificationSQLCrud(new NotificationDataModel)
    )
  ).countNotifications(req, res);
});

app.get("/carousel", (req: express.Request, res: express.Response) => {
  const carouselDataModel: CarouselDataModel = new CarouselDataModel();
  const carouselDataInterface: CarouselDataInterface = new CarouselDataInterface(carouselDataModel);
  const carouselBusinessService: CarouselBusinessService = new CarouselBusinessService(carouselDataInterface);
  const carouselController: CarouselController = new CarouselController(carouselBusinessService);
  carouselController.getProjects(req, res);
});
app.get("/faqs", (req, res) => {

  let mysql: crudInterface = new MysqlCrudInterface();
  let faqService: businessFaq.ServiceFaq = new businessFaq.ServiceFaq(mysql);
  let faqController: faq.faqController = new faq.faqController(faqService);
  faqController.getFaqs(req, res);

});

app.get("/topic/:topic", (req, res) => {
  let mysql: crudInterface = new MysqlCrudInterface();
  let faqService: businessFaq.ServiceFaq = new businessFaq.ServiceFaq(mysql);
  let faqController: faq.faqController = new faq.faqController(faqService);
  faqController.getFaqsByTopic(req, res);
})

// set port, listen for requests
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});
