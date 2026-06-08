const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: "egp" },
  status: { type: String, enum: ["completed", "refunded", "free"], default: "completed" },
  stripeSessionId: { type: String, sparse: true, unique: true }, // تأكد أن unique و sparse في مكان واحد
  stripePaymentIntentId: { type: String, sparse: true },
  paidAt: { type: Date, default: Date.now },
});

paymentSchema.index({ patient: 1, doctor: 1 });

const Payment = mongoose.model("Payment", paymentSchema);
module.exports = { Payment };