const { mongoose } = require("mongoose");


const BannerSchema = new mongoose.Schema({
  BannerName: {
    type: String,
    required: true,

  },
  BannerImage: {
    type: String,
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model("Banner", BannerSchema);


