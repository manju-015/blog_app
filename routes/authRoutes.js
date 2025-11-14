const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// 🔐 Auth Routes
router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/logout", authController.logout);


router.get("/", (req, res) => {
    res.render("index", { title: "Home Page" });
});

module.exports = router;