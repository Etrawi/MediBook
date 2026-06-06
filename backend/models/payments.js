const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
    required: true,
  },
  amount: {
    type: Number,
    required: true,
    min: 0,
    set: (v) => Math.round(v * 100) / 100,
    get: (v) => Math.round(v * 100) / 100,
  },
  currency: { type: String, default: "usd", lowercase: true },
  status: {
    type: String,
    enum: ["completed", "refunded", "free"],
    default: "completed",
  },
  stripeSessionId: { type: String, sparse: true },
  stripePaymentIntentId: { type: String, sparse: true },
  paidAt: { type: Date, default: Date.now },
});

paymentSchema.index({ patient: 1, doctor: 1 });
paymentSchema.index({ stripeSessionId: 1 }, { unique: true, sparse: true });

const Payment = mongoose.model("Payment", paymentSchema);
exports.Payment = Payment;