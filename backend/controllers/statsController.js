const { User } = require("../models/users");
const { Doctor } = require("../models/doctors");
const { Enrollment } = require("../models/enrollments");
const { Payment } = require("../models/payments");

function lastMonths(count) {
  const months = [];
  const now = new Date();
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const end = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59, 999);
    months.push({
      label: d.toLocaleString("en", { month: "short", year: "2-digit" }),
      start: d,
      end,
    });
  }
  return months;
}

function countInRange(items, dateField, start, end) {
  return items.filter((item) => {
    const d = item[dateField];
    return d && d >= start && d <= end;
  }).length;
}

function groupByField(items, field, labels) {
  return labels.map((name) => ({
    name,
    value: items.filter((item) => item[field] === name).length,
  }));
}

exports.admin = async (req, res) => {
  const [users, doctors, enrollments, payments] = await Promise.all([
    User.find().select("role"),
    Doctor.find().select("category isPublished"),
    Enrollment.find({ status: "active" }).select("purchasedAt"),
    Payment.find().select("amount status paidAt"),
  ]);

  const totalPayments = payments
    .filter((p) => p.status === "completed")
    .reduce((sum, p) => sum + (p.amount || 0), 0);

  const months = lastMonths(6);
  const enrollmentsByMonth = months.map((m) => ({
    name: m.label,
    value: countInRange(enrollments, "purchasedAt", m.start, m.end),
  }));

  const paymentsByMonth = months.map((m) => ({
    name: m.label,
    value: Math.round(
      payments
        .filter(
          (p) =>
            p.status === "completed" &&
            p.paidAt >= m.start &&
            p.paidAt <= m.end,
        )
        .reduce((sum, p) => sum + (p.amount || 0), 0) * 100,
    ) / 100,
  }));

  res.send({
    totals: {
      users: users.length,
      doctors: doctors.length,
      published: doctors.filter((c) => c.isPublished).length,
      enrollments: enrollments.length,
      totalPayments: Math.round(totalPayments * 100) / 100,
      paymentCount: payments.length,
    },
    paymentsByMonth,
    usersByRole: groupByField(users, "role", ["admin", "Doctor", "Patient"]),
    doctorsByCategory: groupByField(doctors, "category", ["general", "cardiology", "dermatology", "pediatrics", "dentistry"]),
    publishedStatus: [
      { name: "Published", value: doctors.filter((c) => c.isPublished).length },
      { name: "Draft", value: doctors.filter((c) => !c.isPublished).length },
    ],
    enrollmentsByMonth,
  });
};

exports.doctor = async (req, res) => {
  const doctors = await Doctor.find({ author: req.user._id }).select("category isPublished name");
  const doctorIds = doctors.map((c) => c._id);
  const enrollments = await Enrollment.find({ doctor: { $in: doctorIds }, status: "active" }).select("purchasedAt doctor");
  
  const totalEarnings = await Payment.aggregate([
    { $match: { doctor: { $in: doctorIds }, status: "completed" } },
    { $group: { _id: null, total: { $sum: "$amount" } } }
  ]);

  const months = lastMonths(6);
  const enrollmentsByMonth = months.map((m) => ({
    name: m.label,
    value: countInRange(enrollments, "purchasedAt", m.start, m.end),
  }));

  const topDoctors = await Enrollment.aggregate([
    { $match: { doctor: { $in: doctorIds }, status: "active" } },
    { $group: { _id: "$doctor", value: { $sum: 1 } } },
    { $sort: { value: -1 } },
    { $limit: 5 },
  ]);

  const doctorMap = Object.fromEntries(doctors.map((c) => [c._id.toString(), c.name]));
  const enrollmentsByDoctor = topDoctors.map((row) => ({
    name: doctorMap[row._id.toString()] || "Doctor",
    value: row.value,
  }));

  res.send({
    totals: {
      doctors: doctors.length,
      published: doctors.filter((c) => c.isPublished).length,
      enrollments: enrollments.length,
      earnings: totalEarnings[0]?.total || 0 
    },
    doctorsByCategory: groupByField(doctors, "category", ["general", "cardiology", "dermatology", "pediatrics", "dentistry"]),
    publishedStatus: [
      { name: "Published", value: doctors.filter((c) => c.isPublished).length },
      { name: "Draft", value: doctors.filter((c) => !c.isPublished).length },
    ],
    enrollmentsByMonth,
    enrollmentsByDoctor,
  });
};

exports.patient = async (req, res) => {
  const enrollments = await Enrollment.find({ patient: req.user._id, status: "active" })
    .populate("doctor", "category name")
    .select("purchasedAt doctor");

  const months = lastMonths(6);
  const enrollmentsByMonth = months.map((m) => ({
    name: m.label,
    value: countInRange(enrollments, "purchasedAt", m.start, m.end),
  }));

  const categories = ["general", "cardiology", "dermatology", "pediatrics", "dentistry"];
  const doctorsByCategory = categories.map((name) => ({
    name,
    value: enrollments.filter((e) => e.doctor && e.doctor.category === name).length,
  }));

  res.send({
    totals: { enrolled: enrollments.length },
    enrollmentsByMonth,
    doctorsByCategory,
  });
};