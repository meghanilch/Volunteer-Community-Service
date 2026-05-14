const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: String,
  time: String,
  location: String,
  status: String,
  images: [String],
  whatToBring: [String],
  coordinates: {
    lat: Number,
    lng: Number,
  },
  organizer: String,
  organizerEmail: String,
  organizerPhone: String,
});

module.exports = mongoose.model("Event", EventSchema);
