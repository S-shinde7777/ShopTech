const mongoose = require("mongoose");

const AdminSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
 
  name: {
    type: String,
  },
  PhoneNo: {
    type: Number,
  },
  
  address: {
    type: String,
  }
  
});

module.exports = mongoose.model("Admin", AdminSchema);
