import express from 'express';
import { crudInterface } from './data/models/Interface/crudInterface';
import { MysqlCrudInterface } from './data/models/Interface/adminlogin_data_interface';
import * as AdminLogin from './controllers/adminlogin_controller';
import { AdminLoginService } from './business/service/AdminLogin_business_service';
import fs from 'fs';
import path from 'path';
const app = express();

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
  let imageID = req.body.files;
  
});


app.get("/images/:imageID", (req, res) => {
  let imageID = req.params.imageID;
  console.log("ImageID: " + imageID);

  if (!imageID) {
    res.status(400).send("Geen imageID gevonden");
    return;
  }
  if (fs.existsSync("images")) {
    if (fs.existsSync("images/" + imageID)) {
      res.sendFile(path.join(__dirname, "../images", imageID));
    }
    else {
      res.status(404).send("Image niet gevonden");
    }
  }
  else {
    console.log("Directory bestaat niet. Word aangemaakt.");
    fs.mkdirSync("images");
    if (fs.existsSync("images/" + imageID)) {
      res.sendFile(path.join(__dirname, "../images", imageID));
    }
    else {
      res.status(404).send("Image niet gevonden");
    }
  }


});


// set port, listen for requests
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});
