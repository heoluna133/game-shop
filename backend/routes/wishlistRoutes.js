const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Game = require("../models/Game");
const { protect } = require("../middleware/authMiddleware");
console.log("wishlistRoutes loaded");
router.get("/test", (req, res) => {
  res.json({ message: "wishlist route ok" });
});
router.get("/", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("wishlist");

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    res.json(user.wishlist);
  } catch (error) {
    console.error("Lỗi lấy wishlist:", error);
    res.status(500).json({
      message: "Lỗi server khi lấy wishlist",
      error: error.message,
    });
  }
});

router.post("/:gameId", protect, async (req, res) => {
  try {
    const { gameId } = req.params;

    const user = await User.findById(req.user._id);
    const game = await Game.findById(gameId);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    if (!game) {
      return res.status(404).json({ message: "Không tìm thấy game" });
    }

    const alreadyExists = user.wishlist.some(
      (item) => item.toString() === gameId
    );

    if (!alreadyExists) {
      user.wishlist.push(gameId);
      await user.save();
    }

    const updatedUser = await User.findById(req.user._id).populate("wishlist");
    res.json(updatedUser.wishlist);
  } catch (error) {
    console.error("Lỗi thêm wishlist:", error);
    res.status(500).json({
      message: "Lỗi server khi thêm wishlist",
      error: error.message,
    });
  }
});

router.delete("/:gameId", protect, async (req, res) => {
  try {
    const { gameId } = req.params;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    user.wishlist = user.wishlist.filter(
      (item) => item.toString() !== gameId
    );

    await user.save();

    const updatedUser = await User.findById(req.user._id).populate("wishlist");
    res.json(updatedUser.wishlist);
  } catch (error) {
    console.error("Lỗi xóa wishlist:", error);
    res.status(500).json({
      message: "Lỗi server khi xóa wishlist",
      error: error.message,
    });
  }
});

module.exports = router;