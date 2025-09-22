const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true
  },
  price: { 
    type: Number, 
    required: true
  },
  category: { 
    type: String, 
    required: true
  },
  tags: [{ 
    type: String 
  }],
  description: {
    type: String
  },
  image: { 
    type: String, default: "https://via.placeholder.com/150" 
  }
});

module.exports = mongoose.model("Product", productSchema);
