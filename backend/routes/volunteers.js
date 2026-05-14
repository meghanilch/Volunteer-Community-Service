const express = require("express");
const router = express.Router();
const Volunteer = require("../models/Volunteer");
const Event = require("../models/events");

// POST register
router.post("/register", async (req, res) => {
  const { name, email, phone, eventId } = req.body;
  try {
    const already = await Volunteer.findOne({ email, eventId });
    if (already) return res.status(400).json({ message: "Already joined" });

    const volunteer = await Volunteer.create({ name, email, phone, eventId });
    res.status(201).json(volunteer);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET volunteers for an event
router.get("/check", async (req, res) => {
  const { email, eventId } = req.query;

  if (!email || !eventId) {
    return res.status(400).json({ message: "Missing email or eventId" });
  }

  try {
    const existing = await Volunteer.findOne({ email, eventId });
    res.json({ joined: !!existing });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
//userevents
router.get("/myevents", async (req, res) => {
  const { email } = req.query;
  if (!email) return res.status(400).json({ error: "Email is required" });

  try {
    const registrations = await Volunteer.find({ email });
    const eventIds = registrations.map((r) => r.eventId);
    res.json(eventIds);
  } catch (err) {
    console.error("Failed to fetch user events:", err);
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

module.exports = router;
