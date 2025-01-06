import express from "express";
import { business } from "./business/service/ServiceFoo";
import * as foo from "./controllers/foocontroller";
import { crudInterface } from "./data/Interface/crudInterface";
import { MysqlCrudInterface } from "./data/Interface/mysqlcrudinterface";
import { projectRouter } from "./project";
import { ImageController } from "./controllers/image_controller";
import { ImageBusinessService } from "./business/service/image_business_service";
import { ImageDataInterface } from "./data/Interface/image_data_interface";
import { ImageDataModel } from "./data/models/image_data_model";

const app = express();

app.use(function (req, res, next) {
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS, PUT, PATCH, DELETE"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-Requested-With,content-type"
  );
  res.setHeader("Access-Control-Allow-Credentials", "true");
  const corsWhitelist = ["http://localhost:8080", "http://127.0.0.1:8080"];
  if (
    req.headers.origin !== undefined &&
    corsWhitelist.includes(req.headers.origin)
  ) {
    res.setHeader("Access-Control-Allow-Origin", req.headers.origin);
  }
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

app.post("/user/login", (req, res, next) => {
  console.log(req.body);
  res.json(req.body);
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
