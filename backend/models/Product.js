const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true, default: 0 },
    categoryId: { type: Number, required: true, index: true },
    vegetarian: { type: Boolean, default: false },
    nuts: { type: Boolean, default: false },
    spiciness: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
