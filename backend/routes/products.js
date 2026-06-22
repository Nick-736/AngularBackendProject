const express = require('express');
const router = express.Router();
const Product = require('../models/Product');


router.get('/GetAll', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/GetFiltered', async (req, res) => {
  try {
    const { vegeterian, nuts, spiciness, categoryId } = req.query;
    const query = {};

    if (vegeterian === 'true') query.vegetarian = true;
    if (nuts === 'true') query.nuts = true;
    if (spiciness !== undefined && spiciness !== '' && !isNaN(Number(spiciness))) {
      query.spiciness = { $lte: Number(spiciness) };
    }
    if (categoryId !== undefined && categoryId !== '' && !isNaN(Number(categoryId))) {
      query.categoryId = Number(categoryId);
    }

    const products = await Product.find(query);
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
