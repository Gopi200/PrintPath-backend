import express from 'express';
import { business } from './business/service/ServiceFoo';
import * as foo from './controllers/foocontroller';
import { crudInterface } from './data/Interface/crudInterface';
import { MysqlCrudInterface } from './data/Interface/mysqlcrudinterface';
import { CarouselController } from './controllers/carousel_controller';
import { CarouselBusinessService } from './business/service/carousel_business_service';
import { CarouselDataInterface } from './data/Interface/carousel_data_interface';
import { CarouselDataModel } from './data/models/carousel_data_model';
import { ShoppingCartDataModel } from './data/models/shoppingcart_data_model';
import { ShoppingCartDataInterface } from './data/Interface/shoppingcart_data_interface';
import { ShoppingCartBusinessService } from './business/service/shoppingcart_business_service';
import { ShoppingCartController } from './controllers/shoppingcart_controller';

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

app.get("/foo/:id", (req, res) => { 
  //TODO: het aanmaken van deze objecten moet je niet bij elke request doen. Oplossing is om een singleton te gebruiken.
  let mysql: crudInterface = new MysqlCrudInterface();
  let fooService: business.ServiceFoo = new business.ServiceFoo(mysql);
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
