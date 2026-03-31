const express = require("express");
const Game = require("../models/Game");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

console.log("protect:", typeof protect);
console.log("adminOnly:", typeof adminOnly);

// GET ALL GAMES
router.get("/", async (req, res) => {
  try {
    const games = await Game.find().sort({ createdAt: -1 });
    res.json(games);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET GAME BY ID
router.get("/:id", async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({ message: "Không tìm thấy game" });
    }

    res.json(game);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD GAME
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { title, price, image, description, category } = req.body;

    if (!title || !price || !image || !description || !category) {
      return res.status(400).json({
        message: "Vui lòng nhập đầy đủ thông tin game",
      });
    }

    const game = new Game({
      title,
      price,
      image,
      description,
      category,
    });

    await game.save();

    res.status(201).json({
      message: "Thêm game thành công",
      game,
    });
  } catch (error) {
    res.status(500).json({
      message: "Thêm game thất bại",
      error: error.message,
    });
  }
});

// UPDATE GAME
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const { title, price, image, description, category } = req.body;

    const updatedGame = await Game.findByIdAndUpdate(
      req.params.id,
      { title, price, image, description, category },
      { new: true, runValidators: true }
    );

    if (!updatedGame) {
      return res.status(404).json({
        message: "Không tìm thấy game để cập nhật",
      });
    }

    res.json({
      message: "Cập nhật game thành công",
      game: updatedGame,
    });
  } catch (error) {
    res.status(500).json({
      message: "Cập nhật game thất bại",
      error: error.message,
    });
  }
});

// DELETE GAME
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const deletedGame = await Game.findByIdAndDelete(req.params.id);

    if (!deletedGame) {
      return res.status(404).json({
        message: "Không tìm thấy game để xóa",
      });
    }

    res.json({
      message: "Xóa game thành công",
      game: deletedGame,
    });
  } catch (error) {
    res.status(500).json({
      message: "Xóa game thất bại",
      error: error.message,
    });
  }
});

module.exports = router;