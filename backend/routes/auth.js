const express = require("express");
const nodemailer = require("nodemailer");
const router = express.Router();

const User = require("../models/user"); // ✅ Import the User model
const codes = {}; // In-memory store: { email: { code, expiresAt } }

// Generate 6-digit code
const generateCode = () => Math.floor(100000 + Math.random() * 900000).toString();

// Setup transporter for Gmail SMTP using environment variables
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ──────────────────────────────────────
// 📤 Send verification code to email
// ──────────────────────────────────────
router.post("/send-code", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required" });

  const code = generateCode();
  const expiresAt = Date.now() + 10 * 60 * 1000; // Expires in 10 mins
  codes[email] = { code, expiresAt };

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your Verification Code",
      text: `Your verification code is: ${code}`,
    });
    console.log(`✅ Sent code ${code} to ${email}`);
    res.json({ message: "Verification code sent to email." });
  } catch (err) {
    console.error("Email sending error:", err);
    res.status(500).json({ error: "Failed to send email." });
  }
});

// ──────────────────────────────────────
// ✅ Verify Code + Save to MongoDB
// ──────────────────────────────────────
router.post("/verify-code", async (req, res) => {
  const { email, code } = req.body;
  const record = codes[email];

  if (!record) return res.status(400).json({ error: "No code sent to this email." });
  if (Date.now() > record.expiresAt) return res.status(400).json({ error: "Code expired." });
  if (record.code !== code) return res.status(400).json({ error: "Invalid code." });

  delete codes[email]; // Remove used code

  try {
    // 🔁 Check if user exists
    let user = await User.findOne({ email });

    if (!user) {
      // ✅ Save new user to MongoDB
      user = await User.create({ email });
      console.log("✅ New user saved to MongoDB:", user.email);
    } else {
      console.log("🔁 User already exists:", user.email);
    }

    // You could return a JWT token or session token here instead
    return res.json({ message: "OTP verified", user });
  } catch (err) {
    console.error("Error saving user:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
