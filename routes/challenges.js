const express = require('express');
const router = express.Router();
const HiringChallenge = require('../models/HiringChallenge');
const auth = require('../middleware/authMiddleware');

// GET
router.get('/', async (req, res) => {
  const arr = await HiringChallenge.find().sort({ createdAt: -1 });
  res.json(arr);
});

// POST (protected)
router.post('/', auth, async (req, res) => {
  const { name, companyName, location, description } = req.body;
  try {
    const obj = new HiringChallenge({ name, companyName, location, description });
    await obj.save();
    res.status(201).json(obj);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Invalid data' });
  }
});

module.exports = router;
