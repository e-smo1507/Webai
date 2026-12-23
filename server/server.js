const mongoose =require("mongoose");
const express = require("express");
const cors = require("cors");
const Contact = require("./models/Contact");
require("dotenv").config();

// Create an Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Welcome to webAI Tech Solution Backend!");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend server is running successfully!"
  });
});
app.post("/api/contact", async (req, res) => {
  try {
    console.log("Received Data:", req.body);

    const { name, email, phone, subject, message } = req.body;

    const newContact = new Contact({
      name,
      email,
      phone,
      subject,
      message
    });

    await newContact.save();

    res.status(201).json({
      success: true,
      message: "Contact submitted successfully!"
    });

  } catch (error) {
  console.error("Contact API Error:", error.message);

  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: Object.values(error.errors).map(
        (err) => err.message
      )
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
}
});

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");

    app.listen(PORT,"0.0.0.0" ,() => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

startServer();