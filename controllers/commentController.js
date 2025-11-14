const Comment = require("../models/Comment");
const Blog = require("../models/Blog");

// ➕ Add a new comment
exports.addComment = async (req, res) => {
  try {
    const { blogId, text } = req.body;

    if (!text || !blogId) {
      return res.status(400).json({ message: "Text and blogId are required" });
    }

    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const comment = await Comment.create({
      blogId,
      userId: req.user._id,
      text,
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: "Failed to add comment", error: error.message });
  }
};

// 📄 Get all comments for a blog
exports.getCommentsByBlog = async (req, res) => {
  try {
    const comments = await Comment.find({ blogId: req.params.blogId })
      .populate("userId", "username email")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching comments", error: error.message });
  }
};

// ❌ Delete a comment (only owner or admin)
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.userId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to delete this comment" });
    }

    await comment.deleteOne();
    res.json({ message: "Comment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting comment", error: error.message });
  }
};