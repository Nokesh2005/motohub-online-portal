const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  name: String,
  mobile: String,
  dob: Date,
  address: String,
  cart: Array, // the list of bikes
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", orderSchema);
