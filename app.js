require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const path = require('path');
const session = require("express-session");

const app = express();
const PORT = process.env.PORT || 4000;

// Debug log
console.log("Mongo URI:", process.env.MONGO_URI);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));


// Session middleware
app.use(session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

  // EJS setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


// Routes 
app.use(`/`, require(`./routes/authRoutes`));
app.use(`/blogs`, require(`./routes/blogRoutes`));
app.use(`/admin`, require(`./routes/adminRoutes`));
app.use("/auth",require("./routes/authRoutes"));


// Routes for Home Page
app.get("/", (req, res) => {
  res.send("Hello World!!");
});

app.listen(PORT, () => {
  console.log(`🚀 Server started at http://localhost:${PORT}`);
});