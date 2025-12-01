const fs = require("fs");
const path = require("path");
const rootDir = require("../utils/pathUtil");
const homeFilePath = path.join(rootDir, "data", "homes.json");
module.exports = class Home {
  constructor(houseName, price, location, rating, photoUrl) {
    this.houseName = houseName;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this.photoUrl = photoUrl;
  }
  save() {
    Home.fetchAll((registeredHomes) => {
      if (this.id) {
        registeredHomes = registeredHomes.map((home) =>
          home.id === this.id ? this : home
        );
      } else {
        this.id = Math.random().toString();
        registeredHomes.push(this);
      }

      fs.writeFile(homeFilePath, JSON.stringify(registeredHomes), (err) => {
        console.log("File Writing Conculded", err);
      });
    });
  }
  static fetchAll(callback) {
    fs.readFile(homeFilePath, (err, data) => {
      if (err) {
        return callback([]);
      }

      if (!data.length) {
        return callback([]); // file empty
      }

      try {
        const homes = JSON.parse(data);
        callback(homes);
      } catch (error) {
        console.error("JSON Parse Error:", error.message);
        callback([]);
      }
    });
  }
  static findById(homeId, callback) {
    this.fetchAll((homes) => {
      const homeFound = homes.find((home) => home.id === homeId);
      callback(homeFound);
    });
  }
  static deleteById(homeId, callback) {
    this.fetchAll((homes) => {
      const homeFound = homes.filter((home) => home.id !== homeId);
      fs.writeFile(homeFilePath, JSON.stringify(homeFound), callback);
    });
  }
};
