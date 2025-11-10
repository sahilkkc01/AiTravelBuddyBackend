// routes/payments.js
const express = require("express");
const router = express.Router();
const { createOrder, verifyWebhookSignature } = require("../services/razorpayService");
require("dotenv").config();

// Create a test order
router.post("/order", async (req, res) => {
  try {
    const { amount } = req.body;
    const order = await createOrder(amount || 159); // default ₹159
    res.json(order);
  } catch (err) {
    console.error("order create error", err);
    res.status(500).json({ message: "Failed to create order" });
  }
});

// Webhook receiver (Razorpay will POST here)
router.post("/webhook", express.json({ type: "*/*" }), (req, res) => {
  const signature = req.headers["x-razorpay-signature"];
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const valid = verifyWebhookSignature(req.body, signature, secret);
  if (!valid) {
    console.warn("Invalid webhook signature");
    return res.status(400).send("Invalid signature");
  }

  // Handle events
  const event = req.body.event;
  console.log("Razorpay webhook event:", event);

  // Example: payment.captured
  if (event === "payment.captured") {
    const payment = req.body.payload.payment.entity;
    // TODO: lookup order, mark booking as paid, generate invoice...
    console.log("Payment captured:", payment);
  }

  res.json({ ok: true });
});

module.exports = router;
