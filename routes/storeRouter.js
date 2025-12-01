const express = require("express");
const storeRouter = express.Router();
const storeController = require("../controllers/storeController");
storeRouter.get("/", storeController.getIndex);
storeRouter.get("/homes", storeController.getHomes);
storeRouter.get("/bookings", storeController.getBookings);
storeRouter.get("/favorites", storeController.getFavorites);
storeRouter.post("/favorites", storeController.postAddToFavorites);
storeRouter.get("/homes/:homeId", storeController.getHomeDetails);
storeRouter.post(
  "/favorites/delete/:homeId",
  storeController.postDeleteFromFavorites
);
module.exports = storeRouter;
