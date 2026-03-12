const mongoose = require("mongoose");

const Scheema = mongoose.Schema;
const ProductScheema = new Scheema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    required: true,
  },

  inStock: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  //   isDeleted: {
  //     type: Boolean,
  //     default: false,
  //   },
  //   deletedAt: {
  //     type: Date,
  //     default: null,
  //   },
});

const ProductModel = mongoose.model("product", ProductScheema);

module.exports = ProductModel;
