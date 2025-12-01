const express = require("express");

const hostRouter = express.Router();
const hostController = require("../controllers/hostController");
hostRouter.get("/add-home", hostController.getAddHome);
hostRouter.get("/edit-home/:homeId", hostController.getEditHome);
hostRouter.post("/edit-home", hostController.postEditHome);
hostRouter.post("/add-home", hostController.postAddHome);
hostRouter.post("/delete-home/:homeId", hostController.postDeleteHome);
hostRouter.get("/host-homes-list", hostController.getHostHomes);
module.exports = hostRouter;
