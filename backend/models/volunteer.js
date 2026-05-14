// models/volunteer.js
const mongoose = require("mongoose");

const VolunteerSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  eventId: Number, // ← Changed from ObjectId to Number
});

module.exports = mongoose.model("Volunteer", VolunteerSchema);
