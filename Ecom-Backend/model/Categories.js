const mongoose = require("mongoose");

const CategoriesSchema = new mongoose.Schema(
  {
    CategoriesName: {
      type: String,
      required: true,
     
    },

    CategoriesImage: {
      type: String, // Image URL ya file path
      required: true,
    },
    Description: {
      type: String,
      required: true,
    },  
  
  },
  {
    timestamps: true,
    // Disable automatic timestamps
  }
);

module.exports = mongoose.model("Categories", CategoriesSchema);