const mongoose = require('mongoose');

// Create Bike Schema
const bikeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  price: { type: Number, required: true },
  description: { type: String },
}, { timestamps: true });

// Create and export the Bike model
module.exports = mongoose.model('Bike', bikeSchema);
