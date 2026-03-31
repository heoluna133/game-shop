const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
console.log("wishlistRoutes loaded");
dotenv.config({ path: path.join(__dirname, ".env") });

const gameRoutes = require("./routes/gameRoutes");
const authRoutes = require("./routes/auth");
const vnpayRoutes = require("./routes/vnpay");
const seedDatabase = require("./seedData");
const wishlistRoutes = require("./routes/wishlistRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/games", gameRoutes);
app.use("/api", authRoutes);
app.use("/api/vnpay", vnpayRoutes);
app.use("/api/wishlist", wishlistRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running...");
});

app.get("/api/ping", (req, res) => {
  res.json({ message: "PING OK" });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    await seedDatabase();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.log("MongoDB Error:", err.message);
  }
}

startServer();

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const path = require("path");

// dotenv.config({ path: path.join(__dirname, ".env") });

// const gameRoutes = require("./routes/gameRoutes");
// const authRoutes = require("./routes/auth");
// const vnpayRoutes = require("./routes/vnpay");

// console.log("ENV CHECK SERVER:", {
//   VNP_TMN_CODE: process.env.VNP_TMN_CODE || "missing",
//   VNP_HASH_SECRET: process.env.VNP_HASH_SECRET ? "OK" : "missing",
//   VNP_URL: process.env.VNP_URL || "missing",
//   VNP_RETURN_URL: process.env.VNP_RETURN_URL || "missing",
//   FRONTEND_URL: process.env.FRONTEND_URL || "missing",
// });

// const app = express();

// app.use(cors());
// app.use(express.json());

// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Connected"))
//   .catch((err) => console.log("MongoDB Error:", err));

// app.use("/api/games", gameRoutes);
// app.use("/api", authRoutes);
// app.use("/api/vnpay", vnpayRoutes);

// app.get("/", (req, res) => {
//   res.send("Backend is running...");
// });

// app.get("/api/ping", (req, res) => {
//   res.json({ message: "PING OK" });
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });