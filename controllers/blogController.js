const Blog = require("../models/Blog");

// 🟢 Create Blog
exports.createBlog = async (req, res) => {
  try {
    const { title, content, tags, image } = req.body;

    const blog = new Blog({
      title,
      content,
      tags,
      image,
      author: req.user.id, // user info from JWT
    });

    await blog.save();
    res.status(201).json({ message: "Blog created successfully", blog });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🟣 Get All Blogs
exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "username email")
      .sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🟠 Get Single Blog
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("author", "username email");
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔵 Update Blog (only by author)
exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    if (blog.author.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized to edit this blog" });

    const updated = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: "Blog updated successfully", updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔴 Delete Blog (only by author)
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    if (blog.author.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized to delete this blog" });

    await blog.deleteOne();
    res.json({ message: "Blog deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};