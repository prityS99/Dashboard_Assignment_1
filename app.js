require('dotenv').config();
const express = require('express');
const path = require('path');
const DatabaseConnection = require("./app/config/dbcon");

// console.log(path);

const app = express();

DatabaseConnection();

app.set("view engine", "ejs");
app.set("views", "views");


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));


//PRODUCT ROUTE//
const productRoute = require("./app/routes/productRoute");
app.use("/api/v1", productRoute);



const port = 4002
app.listen(port, () => {
  console.log("server is running in this port", port);
});


