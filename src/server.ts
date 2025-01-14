import express from 'express';
import { business } from './business/service/ServiceFoo';
import { businessFaq } from './business/service/serviceFaq';
import * as foo from './controllers/foocontroller';
import * as faq from "./controllers/faqController";
import { crudInterface } from './data/Interface/crudInterface';
import { MysqlCrudInterface } from './data/Interface/mysqlcrudinterface';
import { pool } from './util/database';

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

app.get("/foo/:id", (req, res) => {
  //TODO: het aanmaken van deze objecten moet je niet bij elke request doen. Oplossing is om een singleton te gebruiken.
  let mysql: crudInterface = new MysqlCrudInterface();
  let fooService: business.ServiceFoo = new business.ServiceFoo(mysql);
  let fooController: foo.FooController = new foo.FooController(fooService);
  fooController.getFooById(req, res);
});
/**
 * De endpoint voor alle Faq vragen ophalen
 * @author Melissa
 */
app.get("/faqs", (req, res) => {// req is wat je binnenkrijgt. 

  let mysql: crudInterface = new MysqlCrudInterface();     //maak een nieuwe instance van het crudInterface class
  let faqService: businessFaq.ServiceFaq = new businessFaq.ServiceFaq(mysql);    //maak een nieuwe instance van de Service class
  let faqController: faq.faqController = new faq.faqController(faqService);   // maak een nieuwe instance van de faqcontroller class
  faqController.getFaqs(req, res);    //roep de functie getFaqs aan. Deze functie heeft alle hiervoor aangeroepen objecten nodig

});
/**
 * De endpoint voor een specifieke vraag ophalen
 * @author Melissa
 */
app.get("/question/:question", (req, res) => {
  let mysql: crudInterface = new MysqlCrudInterface();
  let faqService: businessFaq.ServiceFaq = new businessFaq.ServiceFaq(mysql);
  let faqController: faq.faqController = new faq.faqController(faqService);
  faqController.getQuestionById(req, res);
})

/**
 * endpoint voor het aanpassen van een vraag
 * @author Melissa
 */
app.put("/faq", (req, res) => {
  let mysql: crudInterface = new MysqlCrudInterface();
  let faqService: businessFaq.ServiceFaq = new businessFaq.ServiceFaq(mysql);
  let faqController: faq.faqController = new faq.faqController(faqService);
  faqController.editQuestion(req, res);
})
/**
 * endpoint voor alle vragen binnen een topic ophalen
 * @author Melissa
 */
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
