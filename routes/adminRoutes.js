const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");

// 🧩 Middleware to verify admin
const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admins only." });
  }
  next();
};

// 👥 Get all users
router.get("/users", protect, adminOnly, adminController.getAllUsers);

// 🗑 Delete user
router.delete("/user/:id", protect, adminOnly, adminController.deleteUser);

// 🧾 Get all blogs (admin view)
router.get("/blogs", protect, adminOnly, adminController.getAllBlogsAdmin);

// ❌ Delete any blog
router.delete("/blog/:id", protect, adminOnly, adminController.deleteBlogAdmin);

module.exports = router;