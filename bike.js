const express = require('express');
const router = express.Router();
const Bike = require('../models/Bike');  // ⬅️ Import your Bike model

// CREATE - Add new bike
router.post('/', (req, res) => {
  const { name, model, year, price, description } = req.body; // ⬅️ Get data from frontend/postman

  // Create new bike instance
  const newBike = new Bike({
    name,
    model,
    year,
    price,
    description,
  });

  // Save the new bike to MongoDB
  newBike.save()
    .then((bike) => {
      console.log(bike); // ✅ Log bike saved in DB
      res.status(201).json({
        message: 'Bike added successfully',
        bike: bike   // ✅ Send back the saved bike data
      });
    })
    .catch((err) => {
      console.error('❌ Error while saving bike:', err);
      res.status(500).json({ error: 'Internal Server Error' });
    });
});

module.exports = router;
