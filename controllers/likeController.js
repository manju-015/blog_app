const Like = require("../models/Like");
const Blog = require("../models/Blog");

// ❤️ Like or Unlike a blog (toggle)
exports.toggleLike = async (req, res) => {
  try {
    const { blogId } = req.body;

    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const existingLike = await Like.findOne({
      blog: blogId,
      user: req.user._id,
    });

    if (existingLike) {
      // Unlike
      await existingLike.deleteOne();
      return res.json({ liked: false, message: "Unliked successfully" });
    } else {
      // Like
      await Like.create({ blog: blogId, user: req.user._id });
      return res.json({ liked: true, message: "Liked successfully" });
    }
  } catch (error) {
    res.status(500).json({ message: "Error toggling like", error: error.message });
  }
};

// 📊 Get total likes for a blog
exports.getLikesCount = async (req, res) => {
  try {
    const count = await Like.countDocuments({ blog: req.params.blogId });
    res.json({ blogId: req.params.blogId, likes: count });
  } catch (error) {
    res.status(500).json({ message: "Error fetching likes count", error: error.message });
  }
};