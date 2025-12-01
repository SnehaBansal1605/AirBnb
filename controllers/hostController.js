const Home = require("../Models/home");

exports.getAddHome = (req, res, next) => {
  res.render("host/edit-home", {
    pageTitle: "Add Home to airbnb",
    currentPage: "addHome",
    editing: false,
  });
};
exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === "true";
  Home.findById(homeId, (home) => {
    if (!home) {
      return res.redirect("/host/host-homes-list");
    }
    res.render("host/edit-home", {
      pageTitle: "Edit Home on airbnb",
      currentPage: "editHome",
      editing,
      home,
    });
  });
};
exports.getHostHomes = (req, res, next) => {
  Home.fetchAll((registeredHomes) =>
    res.render("host/host-home-list", {
      registeredHomes,
      pageTitle: "airbnb Host Home",
      currentPage: "hostHome",
    })
  );
};
exports.postAddHome = (req, res, next) => {
  const { houseName, price, location, rating, photoUrl } = req.body;
  const home = new Home(houseName, price, location, rating, photoUrl);
  home.save();
  res.redirect("/host/host-homes-list");
};
exports.postEditHome = (req, res, next) => {
  const { id, houseName, price, location, rating, photoUrl } = req.body;
  const home = new Home(houseName, price, location, rating, photoUrl);
  home.id = id;
  home.save();
  res.redirect("/host/host-homes-list");
};
exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.deleteById(homeId, (err) => {
    if (err) {
      console.log(err);
    }
    res.redirect("/host/host-homes-list");
  });
};
