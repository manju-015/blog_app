const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blogController");
const { protect } = require("../middleware/authMiddleware");

// 🟢 Create blog (only logged-in user)
router.post("/", protect, blogController.createBlog);

// 🟣 Get all blogs (public)
router.get("/", blogController.getAllBlogs);

// 🟠 Get single blog
router.get("/:id", blogController.getBlogById);

// 🔵 Update blog (only author)
router.put("/:id", protect, blogController.updateBlog);

// 🔴 Delete blog (only author)
router.delete("/:id", protect, blogController.deleteBlog);

module.exports = router;