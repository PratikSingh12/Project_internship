const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  status: {
    type: String,
    enum: ["pending", "completed"],
    default: "pending"
  },
  createdBy: {
    type: String,   // store user's email
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Resource", resourceSchema);
