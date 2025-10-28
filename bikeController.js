const Bike = require('../models/Bike');

// GET all bikes
exports.getAllBikes = async (req, res) => {
    try {
        const bikes = await Bike.find();
        res.json(bikes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST add new bike
exports.addBike = async (req, res) => {
    const { name, brand, modelYear, price, imageUrl, description } = req.body;

    try {
        const newBike = new Bike({ name, brand, modelYear, price, imageUrl, description });
        await newBike.save();
        res.status(201).json(newBike);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
