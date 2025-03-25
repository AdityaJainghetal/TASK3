const express = require("express");
const route =express.Router();
const productController = require("../Controllers/ProductController");


route.post("/productdatashow", productController.productDataShow);


module.exports =route;