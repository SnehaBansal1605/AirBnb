const fs = require("fs");
const path = require("path");
const rootDir = require("../utils/pathUtil");
const favoriteFilePath = path.join(rootDir, "data", "favorites.json");
module.exports = class Favorite {
  static addToFavorites(homeId, callback) {
    Favorite.getFavoritesList((favorites) => {
      if (!favorites.includes(homeId)) {
        favorites.push(homeId);

        fs.writeFile(favoriteFilePath, JSON.stringify(favorites), callback);
        console.log("added to favorites", favorites);
      }
    });
  }
  static getFavoritesList(callback) {
    fs.readFile(favoriteFilePath, (err, data) => {
      if (err) {
        return callback([]);
      }
      if (!data.length) {
        return callback([]);
      } 
      try {
        const favorites = JSON.parse(data);
        callback(favorites);
      } catch (error) {
        console.error("JSON Parse Error:", error.message);
        callback([]);
      }
    });
  }
  static deleteById(delHomeId, callback) {
    Favorite.getFavoritesList((homeIds) => {
      const updated = homeIds.filter((homeid) => homeid !== delHomeId);
      fs.writeFile(favoriteFilePath, JSON.stringify(updated), callback);
    });
  }
};
