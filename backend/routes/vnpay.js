const express = require("express");
const crypto = require("crypto");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "../.env") });

const router = express.Router();

router.get("/test", (req, res) => {
  res.json({ message: "VNPAY route OK" });
});

function sortObject(obj) {
  const sorted = {};
  Object.keys(obj)
    .sort()
    .forEach((key) => {
      sorted[key] = obj[key];
    });
  return sorted;
}

function pad2(num) {
  return String(num).padStart(2, "0");
}

function formatDate(date) {
  return (
    date.getFullYear().toString() +
    pad2(date.getMonth() + 1) +
    pad2(date.getDate()) +
    pad2(date.getHours()) +
    pad2(date.getMinutes()) +
    pad2(date.getSeconds())
  );
}

function addMinutes(date, minutes) {
  return new Date(date.getTime() + minutes * 60 * 1000);
}

function removeVietnameseTones(str = "") {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/[^a-zA-Z0-9\s|,.-]/g, "")
    .trim();
}

router.post("/create-payment-url", async (req, res) => {
  try {
    const missingVars = [];

    if (!process.env.VNP_TMN_CODE) missingVars.push("VNP_TMN_CODE");
    if (!process.env.VNP_HASH_SECRET) missingVars.push("VNP_HASH_SECRET");
    if (!process.env.VNP_URL) missingVars.push("VNP_URL");
    if (!process.env.VNP_RETURN_URL) missingVars.push("VNP_RETURN_URL");
    if (!process.env.FRONTEND_URL) missingVars.push("FRONTEND_URL");

    console.log("ENV CHECK VNPAY:", {
      VNP_TMN_CODE: process.env.VNP_TMN_CODE || "missing",
      VNP_HASH_SECRET: process.env.VNP_HASH_SECRET ? "OK" : "missing",
      VNP_URL: process.env.VNP_URL || "missing",
      VNP_RETURN_URL: process.env.VNP_RETURN_URL || "missing",
      FRONTEND_URL: process.env.FRONTEND_URL || "missing",
    });

    if (missingVars.length > 0) {
      return res.status(500).json({
        message: "Thieu cau hinh VNPAY trong .env",
        missingVars,
      });
    }

    const { amount, orderDescription, bankCode } = req.body;

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({ message: "So tien khong hop le" });
    }

    const now = new Date();
    const createDate = formatDate(now);
    const expireDate = formatDate(addMinutes(now, 15));
    const txnRef = `GS${Date.now()}`;

    const ipAddr =
      req.headers["x-forwarded-for"]?.split(",")[0] ||
      req.socket?.remoteAddress ||
      "127.0.0.1";

    const vnpParams = {
      vnp_Version: "2.1.0",
      vnp_Command: "pay",
      vnp_TmnCode: process.env.VNP_TMN_CODE,
      vnp_Amount: Math.round(Number(amount) * 100),
      vnp_CreateDate: createDate,
      vnp_CurrCode: "VND",
      vnp_IpAddr: ipAddr,
      vnp_Locale: "vn",
      vnp_OrderInfo: removeVietnameseTones(
        orderDescription || `Thanh toan don hang ${txnRef}`
      ).slice(0, 255),
      vnp_OrderType: "other",
      vnp_ReturnUrl: process.env.VNP_RETURN_URL,
      vnp_TxnRef: txnRef,
      vnp_ExpireDate: expireDate,
    };

    if (bankCode) {
      vnpParams.vnp_BankCode = bankCode;
    }

    const sortedParams = sortObject(vnpParams);
    const signData = new URLSearchParams(sortedParams).toString();

    const secureHash = crypto
      .createHmac("sha512", process.env.VNP_HASH_SECRET)
      .update(Buffer.from(signData, "utf-8"))
      .digest("hex");

    const paymentUrl =
      process.env.VNP_URL +
      "?" +
      new URLSearchParams({
        ...sortedParams,
        vnp_SecureHash: secureHash,
      }).toString();

    console.log("VNPAY PAYMENT URL CREATED");

    return res.json({
      paymentUrl,
      txnRef,
    });
  } catch (error) {
    console.log("VNPAY ERROR:", error);
    return res.status(500).json({
      message: "Khong tao duoc link thanh toan",
      error: error.message,
    });
  }
});

router.get("/return", (req, res) => {
  res.redirect(`${process.env.FRONTEND_URL}/payment-result`);
});

router.get("/ipn", (req, res) => {
  res.json({ RspCode: "00", Message: "Confirm Success" });
});

module.exports = router;