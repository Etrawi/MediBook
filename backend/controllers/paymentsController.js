const Stripe = require("stripe");
const { Doctor } = require("../models/doctors");
const { Enrollment } = require("../models/enrollments");
const { Payment } = require("../models/payments");

let stripeClient = null;

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  if (!stripeClient) stripeClient = new Stripe(key);
  return stripeClient;
}

function getDoctorAmount(doctor) {
  const discount = doctor.discount || 0;
  return Math.max(0, Math.round((doctor.price - discount) * 100) / 100);
}

function getStripePrice(doctor) {
  return Math.round(getDoctorAmount(doctor) * 100);
}

async function recordPayment({
  patientId,
  doctorId,
  amount,
  currency = "usd",
  status = "completed",
  stripeRef,
  stripePaymentIntentId,
}) {
  if (!patientId || !doctorId || !stripeRef) return false;

  const existingPayment = await Payment.findOne({ stripeSessionId: stripeRef });
  if (existingPayment) {
    await Enrollment.findOneAndUpdate(
      { patient: patientId, doctor: doctorId },
      {
        patient: patientId,
        doctor: doctorId,
        stripeSessionId: stripeRef,
        status: "active",
        purchasedAt: existingPayment.paidAt || new Date(),
      },
      { upsert: true, new: true },
    );
    return true;
  }

  const existingForDoctor = await Payment.findOne({
    patient: patientId,
    doctor: doctorId,
  });
  if (existingForDoctor) {
    await Enrollment.findOneAndUpdate(
      { patient: patientId, doctor: doctorId },
      {
        patient: patientId,
        doctor: doctorId,
        stripeSessionId: stripeRef,
        status: "active",
        purchasedAt: existingForDoctor.paidAt || new Date(),
      },
      { upsert: true, new: true },
    );
    return true;
  }

  const doctor = await Doctor.findById(doctorId);
  if (!doctor) return false;

  const finalAmount = amount ?? getDoctorAmount(doctor);
  const paymentStatus = status || (finalAmount === 0 ? "free" : "completed");

  await Enrollment.findOneAndUpdate(
    { patient: patientId, doctor: doctorId },
    {
      patient: patientId,
      doctor: doctorId,
      stripeSessionId: stripeRef,
      status: "active",
      purchasedAt: new Date(),
    },
    { upsert: true, new: true },
  );

  await Payment.create({
    patient: patientId,
    doctor: doctorId,
    amount: finalAmount,
    currency,
    status: paymentStatus,
    stripeSessionId: stripeRef,
    stripePaymentIntentId: stripePaymentIntentId || undefined,
    paidAt: new Date(),
  });

  return true;
}

async function fulfillEnrollment(opts) {
  return recordPayment(opts);
}

exports.createCheckout = async (req, res) => {
  try {
    const stripe = getStripe();
    if (!stripe) {
      return res.status(503).send({ message: "Stripe is not configured." });
    }

    const doctor = await Doctor.findById(req.body.doctorId);
    if (!doctor || !doctor.isPublished) {
      return res.status(404).send({ message: "Doctor not found." });
    }

    const existing = await Enrollment.findOne({
      patient: req.user._id,
      doctor: doctor._id,
      status: "active",
    });
    if (existing) {
      return res.status(400).send({ message: "Already booked with this doctor." });
    }

    const unitAmount = getStripePrice(doctor);

    if (unitAmount <= 0) {
      const stripeRef = `free_${req.user._id}_${doctor._id}`;
      await recordPayment({
        patientId: req.user._id.toString(),
        doctorId: doctor._id.toString(),
        amount: 0,
        status: "free",
        stripeRef,
      });
      return res.send({
        url: `${process.env.STRIPE_SUCCESS_URL}?doctorId=${doctor._id}&free=true`,
        free: true,
      });
    }

    const metadata = {
      doctorId: doctor._id.toString(),
      patientId: req.user._id.toString(),
    };

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { 
              name: doctor.title, 
              description: doctor.description?.substring(0, 200), 
            },
            unit_amount: unitAmount,
          },
          quantity: 1,
        },
      ],
      metadata,
      payment_intent_data: { metadata },
      success_url: `${process.env.STRIPE_SUCCESS_URL}?session_id={CHECKOUT_SESSION_ID}&doctorId=${doctor._id}`,
      cancel_url: process.env.STRIPE_CANCEL_URL || "http://localhost:5173/checkout/cancel",
    });

    res.send({ url: session.url, sessionId: session.id });
  } catch (err) {
    console.error("Stripe Error:", err);
    res.status(500).send({ message: "حدث خطأ أثناء إعداد الدفع", error: err.message });
  }
};

exports.verifyCheckout = async (req, res) => {
  const stripe = getStripe();
  if (!stripe) return res.status(503).send({ message: "Stripe is not configured." });

  const sessionId = req.body.sessionId;
  if (!sessionId) return res.status(400).send({ message: "sessionId is required." });

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const { doctorId, patientId } = session.metadata || {};

    if (!doctorId || !patientId || patientId !== req.user._id.toString()) {
      return res.status(403).send({ message: "Invalid checkout session." });
    }

    if (session.payment_status !== "paid") {
      return res.status(400).send({ message: "Payment has not been completed." });
    }

    const enrolled = await handleCheckoutSessionCompleted(stripe, session);
    res.send({ enrolled: !!enrolled, doctorId });
  } catch (err) {
    res.status(400).send({ message: err.message || "Could not verify payment." });
  }
};

async function handleCheckoutSessionCompleted(stripe, session) {
  let data = session;
  if (!data.metadata?.doctorId && data.id) {
    data = await stripe.checkout.sessions.retrieve(data.id);
  }
  const { doctorId, patientId } = data.metadata || {};
  const amount = data.amount_total != null ? data.amount_total / 100 : undefined;
  const currency = data.currency || "usd";

  return fulfillEnrollment({
    patientId,
    doctorId,
    amount,
    currency,
    status: amount === 0 ? "free" : "completed",
    stripeRef: data.id,
    stripePaymentIntentId: data.payment_intent || undefined,
  });
}

async function handlePaymentIntentSucceeded(stripe, paymentIntent) {
  let { doctorId, patientId } = paymentIntent.metadata || {};

  if (!doctorId && paymentIntent.id) {
    const sessions = await stripe.checkout.sessions.list({
      payment_intent: paymentIntent.id,
      limit: 1,
    });
    const session = sessions.data[0];
    if (session?.metadata) {
      return handleCheckoutSessionCompleted(stripe, session);
    }
  }

  if (!doctorId || !patientId) return false;

  const amount = paymentIntent.amount != null ? paymentIntent.amount / 100 : undefined;

  return fulfillEnrollment({
    patientId,
    doctorId,
    amount,
    currency: paymentIntent.currency || "usd",
    stripeRef: paymentIntent.id,
    stripePaymentIntentId: paymentIntent.id,
  });
}

exports.webhook = async (req, res) => {
  const stripe = getStripe();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !webhookSecret) return res.status(503).send({ message: "Webhook not configured." });

  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err) {
    return res.status(400).send({ message: `Webhook Error: ${err.message}` });
  }

  let enrolled = false;

  try {
    switch (event.type) {
      case "checkout.session.completed":
        enrolled = await handleCheckoutSessionCompleted(stripe, event.data.object);
        break;
      case "payment_intent.succeeded":
        enrolled = await handlePaymentIntentSucceeded(stripe, event.data.object);
        break;
      default:
        break;
    }
  } catch (err) {
    return res.status(500).send({ message: err.message });
  }

  res.json({ received: true, type: event.type, enrolled });
};

exports.myDoctors = async (req, res) => {
  const enrollments = await Enrollment.find({
    patient: req.user._id,
    status: "active",
  })
    .populate({
      path: "doctor",
      populate: { path: "author", select: "name bio email" },
    })
    .sort("-purchasedAt");

  res.send(
    enrollments.map((e) => ({
      enrolledAt: e.purchasedAt,
      doctor: e.doctor,
    })),
  );
};

exports.checkEnrollment = async (req, res) => {
  const enrollment = await Enrollment.findOne({
    patient: req.user._id,
    doctor: req.params.doctorId,
    status: "active",
  });
  res.send({ enrolled: !!enrollment });
};

function formatPaymentRow(p) {
  return {
    _id: p._id,
    amount: p.amount,
    currency: p.currency,
    status: p.status,
    paidAt: p.paidAt,
    stripeSessionId: p.stripeSessionId,
    patient:
      p.patient && typeof p.patient === "object"
        ? { _id: p.patient._id, name: p.patient.name, email: p.patient.email }
        : p.patient,
    doctor:
      p.doctor && typeof p.doctor === "object"
        ? { _id: p.doctor._id, title: p.doctor.title, category: p.doctor.category } 
        : p.doctor,
  };
}

exports.myPayments = async (req, res) => {
  const payments = await Payment.find({ patient: req.user._id })
    .populate("doctor", "title category price") 
    .sort("-paidAt");

  res.send(payments.map(formatPaymentRow));
};

exports.adminPayments = async (req, res) => {
  const payments = await Payment.find()
    .populate("patient", "name email role")
    .populate("doctor", "title category") 
    .sort("-paidAt");

  const completed = payments.filter((p) => p.status === "completed" || p.status === "free");
  const totalAmount = completed.reduce((sum, p) => sum + (p.amount || 0), 0);
  const paidRevenue = payments
    .filter((p) => p.status === "completed")
    .reduce((sum, p) => sum + (p.amount || 0), 0);

  res.send({
    payments: payments.map(formatPaymentRow),
    summary: {
      count: payments.length,
      totalAmount: Math.round(totalAmount * 100) / 100,
      paidRevenue: Math.round(paidRevenue * 100) / 100,
      freeCount: payments.filter((p) => p.status === "free").length,
      refundedCount: payments.filter((p) => p.status === "refunded").length,
    },
  });
};