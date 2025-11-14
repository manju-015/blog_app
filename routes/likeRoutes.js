const express = require("express");
const router = express.Router();
const likeController = require("../controllers/likeController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, likeController.toggleLike);
router.get("/:blogId", likeController.getLikesCount);

module.exports = router;