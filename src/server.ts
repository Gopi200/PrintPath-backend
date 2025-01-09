import express from 'express';
import { crudInterface } from './data/models/Interface/crudInterface';
import { MysqlCrudInterface } from './data/models/Interface/adminlogin_data_interface';
import * as AdminLogin from './controllers/adminlogin_controller';
import { AdminLoginService } from './business/service/AdminLogin_business_service';
import { ImageController } from './controllers/image_controller';
import { settingsController } from './controllers/settings_controller';
import { settingsInterface } from './data/models/Interface/settingsInterface';
import { SettingsBusinessService } from './business/service/settings_business_service';
import { MysqlCrudSettingsInterface } from './data/models/Interface/settings_data_interface';
import { CarouselController } from './controllers/carousel_controller';
import { CarouselBusinessService } from './business/service/carousel_business_service';
import { CarouselDataInterface } from './data/Interface/carousel_data_interface';
import { CarouselDataModel } from './data/models/carousel_data_model';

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

app.post("/admin/login", async (req, res) => {
  // make new instance of mysql interface and service / controllers.
  let mysql: crudInterface = new MysqlCrudInterface();
  let ServiceAdminLogin: AdminLoginService = new AdminLoginService(mysql);
  let adminLoginController: AdminLogin.AdminLoginController = new AdminLogin.AdminLoginController(ServiceAdminLogin);

  // get username and password from request body and store in variables.
  let password = req.body.password;
  let username = req.body.username;

  // send data to controller.
  let loginResult = await adminLoginController.getAdminLoginByUserController({ username, password, req, res });
  let result = typeof loginResult === 'string' ? JSON.parse(loginResult) : loginResult;
  console.log("Result: " + JSON.stringify(result));
});

app.post("/images", (req, res) => {
  let imageController = new ImageController(); // maak een nieuwe instantie van de imagecontroller.
  imageController.postImage(req, res);

});

app.get("/images/:imageID", (req, res) => {
  let imageController = new ImageController(); // maak een nieuwe instantie van de imagecontroller.
  imageController.getImage(req, res);

});

app.get("/settings/:userID/description", (req, res) => {
  console.log("Request received");
  let mysql: settingsInterface = new MysqlCrudSettingsInterface(); // maak een nieuwe instantie van de mysql interface.
  let ServiceSettings: SettingsBusinessService = new SettingsBusinessService(mysql); // maak een nieuwe instantie van de settingsBusinessService.
  let settingscontroller = new settingsController(ServiceSettings); // maak een nieuwe instantie van de settingsController.

  let email = req.params.userID; // haal de email uit de request parameters.
  settingscontroller.GetDescriptionByUser(email, req, res).then((result) => {
    console.log("Result in server.ts: " + JSON.stringify(result));

  });
})

app.post("/settings/:userID/description", (req, res) => {
  console.log('Request received on POST settings/userid/description')
  let mysql: settingsInterface = new MysqlCrudSettingsInterface(); // maak een nieuwe instantie van de mysql interface.
  let ServiceSettings: SettingsBusinessService = new SettingsBusinessService(mysql); // maak een nieuwe instantie van de settingsBusinessService.
  let settingscontroller = new settingsController(ServiceSettings); // maak een nieuwe instantie van de settingsController.

  const email = req.params.userID
  const description = req.body.description
  settingscontroller.updateDescription(email, description, req, res).then((result) => {
    console.log("Result in server.ts: " + JSON.stringify(result))
  })
})

app.get("/carousel", (req: express.Request, res: express.Response) => {
  const carouselDataModel: CarouselDataModel = new CarouselDataModel();
  const carouselDataInterface: CarouselDataInterface = new CarouselDataInterface(carouselDataModel);
  const carouselBusinessService: CarouselBusinessService = new CarouselBusinessService(carouselDataInterface);
  const carouselController: CarouselController = new CarouselController(carouselBusinessService);
  carouselController.getProjects(req, res);
});

// set port, listen for requests
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});