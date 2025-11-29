const express = require("express");
const storeRouter = express.Router();
const storeController = require("../controllers/storeController");
storeRouter.get("/", storeController.getIndex);
storeRouter.get("/homes", storeController.getHomes);
storeRouter.get("/bookings", storeController.getBookings);
storeRouter.get("/favorites", storeController.getFavorites);
module.exports = storeRouter;
