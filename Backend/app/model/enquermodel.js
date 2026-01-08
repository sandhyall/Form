const mongoose = require("mongoose");

const enquerschema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: String,
    required: true,
  },
});

const enquiremodels = mongoose.model("enquires", enquerschema);
module.exports = { enquiremodels };
