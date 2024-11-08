import express from 'express';
import { business } from './business/service/ServiceFoo';
import * as foo from './controllers/foocontroller';
import { crudInterface } from './data/Interface/crudInterface';
import { MysqlCrudInterface } from './data/Interface/mysqlcrudinterface';
import * as AdminLogin from './controllers/adminlogincontroller';
import { AdminLoginbusiness } from './business/service/ServiceAdminLogin';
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

// simple route
app.get("/", (req, res) => {
  res.status(200).json(
    { "Reply": "Hello world!" }
  );
});

app.post("/admin/login", async (req, res) => {

  let mysql: crudInterface = new MysqlCrudInterface();
  let ServiceAdminLogin: AdminLoginbusiness.AdminLogin = new AdminLoginbusiness.AdminLogin(mysql);
  let adminLoginController: AdminLogin.AdminLoginController = new AdminLogin.AdminLoginController(ServiceAdminLogin);

  let password = req.body.password;
  let username = req.body.username;
  try {
    let result = JSON.parse(await adminLoginController.GetAdminloginByUser(username, password, req, res));
    console.log("Result: " + JSON.stringify(result));
    if (result.username == username && result.role == "Admin") {
      res.status(200).json(
        { "Reply": "Login successful!", "user": result }
      );
    }
    else if (result.error == "Found user, not an admin") {
      res.status(401).json(
        { "Reply": "Found user, not an admin" }
      );
    }
    else if (result.error == "No user found") {
      res.status(404).json(
        { "Reply": "Not an user" }
      );
    }
  }
  catch (error) {
    console.log("Error: " + error);
    res.status(500).json(
      { "Reply": "Internal server error." }
    );
  }


});

// set port, listen for requests
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});
