import express from 'express';
import { business } from './business/service/ServiceFoo';
import * as foo from './controllers/foocontroller';
import { crudInterface } from './data/interface/crudInterface';
import { MysqlCrudInterface } from './data/interface/mysqlcrudinterface';
import { CarouselController } from './controllers/carousel_controller';
import { CarouselBusinessService } from './business/service/carousel_business_service';
import { CarouselDataInterface } from './data/interface/carousel_data_interface';
import { CarouselDataModel } from './data/model/carousel_data_model';
import { projectRouter } from "./project_router";
import { ImageController } from "./controllers/image_controller";
import { ImageBusinessService } from "./business/service/image_business_service";
import { ImageDataInterface } from "./data/interface/image_data_interface";
import { ImageDataModel } from "./data/model/image_data_model";

const app = express(); //creates an express application. Exported from express module.

app.use(function (req, res, next) {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:8080");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS, PUT, PATCH, DELETE"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-Requested-With,content-type"
  );
  res.setHeader("Access-Control-Allow-Credentials", "true");
  next();
});

// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

app.use("/projects", projectRouter);

// simple route
app.get("/", (req, res) => {
  res.status(200).json({ Reply: "Hello world!" });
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

app.get("/images/:imageID", (req: express.Request, res: express.Response) => {
  new ImageController(
    new ImageBusinessService(new ImageDataInterface(new ImageDataModel()))
  ).getImage(req, res);
});

app.post("/images", (req: express.Request, res: express.Response) => {
  new ImageController(
    new ImageBusinessService(new ImageDataInterface(new ImageDataModel()))
  ).createImage(req, res);
});

// set port, listen for requests
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});
