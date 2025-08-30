const express = require("express");
const {
  getGenres,
  getProducts,
} = require("../controllers/productsControllers.js");

const productsRouter = express.Router();

productsRouter.get("/genres", getGenres);
productsRouter.get("/", getProducts);

module.exports = productsRouter;
