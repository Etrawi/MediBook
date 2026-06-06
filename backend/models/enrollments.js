const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema({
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
  purchasedAt: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ["active", "refunded"],
    default: "active",
  },
  stripeSessionId: { type: String, unique: true, sparse: true },
});

enrollmentSchema.index({ patient: 1, doctor: 1 }, { unique: true });

const Enrollment = mongoose.model("Enrollment", enrollmentSchema);
exports.Enrollment = Enrollment;