const Favorite = require("../Models/favorite");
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
exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId, (home) => {
    if (!home) {
      res.redirect("/homes");
    } else {
      res.render("store/home-detail", {
        home,
        pageTitle: "airbnb Home Details",
        currentPage: "home",
      });
    }
  });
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
  Favorite.getFavoritesList((favorites) => {
    Home.fetchAll((registeredHomes) => {
      const favoriteWithDetails = favorites.map((favId) =>
        registeredHomes.find((home) => home.id === favId)
      );
      res.render("store/favorite-list", {
        favoriteWithDetails,
        pageTitle: "airbnb Favorites",
        currentPage: "favorites",
      });
    });
  });
};
exports.postAddToFavorites = (req, res, next) => {
  Favorite.addToFavorites(req.body.id, (err) => {
    if (err) {
      console.log("Error adding to favorites");
    }
    res.redirect("/favorites");
  });
};
exports.postDeleteFromFavorites = (req, res, next) => {
  const homeId = req.params.homeId;
  Favorite.deleteById(homeId, (err) => {
    if (err) {
      console.log("Error deleting from favorites");
    }
    res.redirect("/favorites");
  });
};
