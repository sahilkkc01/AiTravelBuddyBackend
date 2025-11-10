// services/razorpayService.js
const Razorpay = require("razorpay");
require("dotenv").config();

const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

async function createOrder(amountINR, receipt = `rcpt_${Date.now()}`) {
  const order = await instance.orders.create({
    amount: Math.round(amountINR * 100), // paise
    currency: "INR",
    receipt,
    payment_capture: 1,
  });
  return order;
}

function verifyWebhookSignature(body, signature, secret) {
  // Razorpay recommends using crypto HMAC-SHA256 verification
  const crypto = require("crypto");
  const expected = crypto.createHmac("sha256", secret).update(JSON.stringify(body)).digest("hex");
  return expected === signature;
}

module.exports = { createOrder, instance, verifyWebhookSignature };
