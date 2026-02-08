const mongoose = require("mongoose");

const RestaurantSchema = new mongoose.Schema(
  {
    address: { type: mongoose.Schema.Types.Mixed },
    borough: { type: String },
    cuisine: { type: String, index: true },
    grades: { type: [mongoose.Schema.Types.Mixed] },
    name: { type: String, index: true },
    restaurant_id: { type: String, index: true },
  },
  { collection: "Restaurants" } // must match Atlas collection name
);

module.exports = mongoose.model("Restaurant", RestaurantSchema);
