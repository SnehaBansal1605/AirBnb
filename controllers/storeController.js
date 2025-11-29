const Home = require("../Models/home");
exports.getIndex = (req, res, next) => {
  Home.fetchAll((registeredHomes) =>
    res.render("store/index", {
      registeredHomes,
      pageTitle: "airbnb Index",
      currentPage: "index",
    })
  );
};
exports.getHomes = (req, res, next) => {
  Home.fetchAll((registeredHomes) =>
    res.render("store/home-list", {
      registeredHomes,
      pageTitle: "airbnb Home",
      currentPage: "home",
    })
  );
};

exports.getBookings = (req, res, next) => {
  Home.fetchAll((registeredHomes) =>
    res.render("store/bookings", {
      registeredHomes,
      pageTitle: "airbnb Bookings",
      currentPage: "bookings",
    })
  );
};
exports.getFavorites = (req, res, next) => {
  Home.fetchAll((registeredHomes) =>
    res.render("store/favorite-list", {
      registeredHomes,
      pageTitle: "airbnb Favorites",
      currentPage: "favorites",
    })
  );
};
