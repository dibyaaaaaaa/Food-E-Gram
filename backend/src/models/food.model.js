const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  video: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  foodPartner: {
    type: mongoose.Schema.Types.ObjectId, // ✅ FIXED
    ref: "foodpartner",                   // should match your model name
    required: true,
  }
});

const foodModel = mongoose.model("food", foodSchema);

module.exports = foodModel;
