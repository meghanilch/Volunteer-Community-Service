const express = require("express");
const router = express.Router();
const Event = require("../models/events");

// GET /api/events - get all events
router.get("/", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/events/:id - get event by ID
router.get("/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: "Event not found" });
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/events/add - add a new event
router.post("/add", async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.json({ message: "Event added successfully", event });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT /api/events/edit/:id - update event by ID
router.put("/edit/:id", async (req, res) => {
  try {
    await Event.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Event updated" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/events/delete/:id - delete event by ID
router.delete("/delete/:id", async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/events/:id/join - increment join count
router.post("/:id/join", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: "Event not found" });

    event.joinedCount += 1;
    await event.save();
    res.json({ joinedCount: event.joinedCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/events/:id/comments - add a comment
router.post("/:id/comments", async (req, res) => {
  try {
    const { user, text } = req.body;
    if (!user || !text) {
      return res.status(400).json({ error: "Missing user or text" });
    }

    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: "Event not found" });

    event.comments.push({ user, text });
    await event.save();
    res.json(event.comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
