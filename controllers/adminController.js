const User = require("../models/User");
const Blog = require("../models/Blog");

// 🟢 Get All Users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔵 Delete User by Admin
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await user.deleteOne();
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🟣 Get All Blogs (admin view)
exports.getAllBlogsAdmin = async (req, res) => {
  try {
    const blogs = await Blog.find()
    .populate("author", "username email");
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔴 Delete Any Blog (admin power)
exports.deleteBlogAdmin = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    await blog.deleteOne();
    res.json({ message: "Blog deleted by admin" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};