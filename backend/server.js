const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Basic root route for testing server
app.get("/", (req, res) => {
  res.send("API is running...");
});

// API routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/volunteers", require("./routes/volunteers"));
app.use("/api/events", require("./routes/event"));



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
