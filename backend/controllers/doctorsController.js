const { Doctor, handleDoctorValidation } = require("../models/doctors");
const { Enrollment } = require("../models/enrollments");
const {
  uploadsPath,
  sliderPathsFromFiles,
  parseTags,
} = require("../helpers/doctorHelpers");
const { canAccessDoctorContent, canModifyDoctor } = require("../helpers/doctorAccess");

function buildQuery(req) {
  const query = {};
  if (req.user?.role === "doctor" && req.query.mine === "true") {
    query.professor = req.user._id;
  }
  if (req.user?.role === "admin" && req.query.all === "true") {
    return query;
  }
  if (!req.user || req.user.role === "patient" || req.query.published === "true") {
    query.isPublished = true;
  }
  return query;
}

exports.getAll = async (req, res) => {
  const query = buildQuery(req);
  const doctors = await Doctor.find(query)
    .populate("author", "name bio email")
    .populate("professor", "name email")
    .sort("title");
  res.status(200).send(doctors);
};

exports.getMine = async (req, res) => {
  const doctors = await Doctor.find({ professor: req.user._id })
    .populate("author", "name bio email")
    .sort("-dateCreated");
  res.status(200).send(doctors);
};

exports.getById = async (req, res) => {
  const doctor = await Doctor.findById(req.params.id)
    .populate("author", "name bio email")
    .populate("professor", "name email");

  if (!doctor) return res.status(404).send({ message: "Doctor not found." });

  if (!doctor.isPublished) {
    const canView = req.user && (req.user.role === "admin" || canModifyDoctor(req.user, doctor));
    if (!canView) return res.status(404).send({ message: "Doctor not found." });
  }
  res.status(200).send(doctor);
};

exports.getLearn = async (req, res) => {
  const doctor = await Doctor.findById(req.params.id)
    .populate("author", "name bio email")
    .populate("professor", "name email");

  if (!doctor) return res.status(404).send({ message: "Doctor not found." });

  const allowed = await canAccessDoctorContent(req.user, doctor);
  if (!allowed) return res.status(403).send({ message: "Enrollment required to access this doctor." });

  res.status(200).send(doctor);
};

exports.getAvailableSlots = async (req, res) => {
  try {
    const { docId, date } = req.body;
    const doctor = await Doctor.findById(docId);
    
    if (!doctor) {
      return res.status(404).send({ message: "Doctor not found" });
    }

    const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
    const availability = doctor.availability.find(a => a.day === dayOfWeek);

    if (!availability) {
      return res.send({ slots: [] });
    }

    const { startTime, endTime, slotDuration } = availability;
    const slots = [];
    
    let start = new Date(`${date}T${startTime}:00`);
    const end = new Date(`${date}T${endTime}:00`);

    const bookedAppointments = await Enrollment.find({ doctor: docId, status: "active" });
    const bookedTimes = bookedAppointments.map(app => app.purchasedAt.toTimeString().substring(0, 5));

    while (start < end) {
      const timeString = start.toTimeString().substring(0, 5);
      if (!bookedTimes.includes(timeString)) {
        slots.push(timeString);
      }
      start.setMinutes(start.getMinutes() + (slotDuration || 30));
    }

    res.send({ slots });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

function buildDoctorFromBody(req) {
  const files = req.files || {};
  const coverFile = files.doctorCover && files.doctorCover[0];
  const sliderFiles = files.doctorSliderImages || [];

  const doctorCover = coverFile ? uploadsPath(coverFile.filename) : req.body.doctorCover;
  const doctorSliderImages = sliderFiles.length > 0 ? sliderPathsFromFiles(sliderFiles) : req.body.doctorSliderImages;

  return {
    title: req.body.title,
    description: req.body.description,
    price: req.body.price,
    discount: req.body.discount || 0,
    doctorCover,
    doctorSliderImages,
    author: req.body.author,
    tags: parseTags(req.body),
    isPublished: req.body.isPublished === true || req.body.isPublished === "true",
    category: req.body.category,
    professor: req.user.role === "doctor" ? req.user._id : (req.body.professor || req.user._id),
    availability: req.body.availability || []
  };
}

exports.create = async (req, res) => {
  req.body.tags = parseTags(req.body);
  const { error } = handleDoctorValidation(req.body);
  if (error) {
    const errorMessages = error.details.map((detail) => detail.message);
    return res.status(400).send({ message: errorMessages.join(", ") });
  }

  const payload = buildDoctorFromBody(req);
  if (req.user.role === "doctor") {
    payload.professor = req.user._id;
  } else if (req.user.role === "admin" && req.body.professor) {
    payload.professor = req.body.professor;
  }

  const doctor = new Doctor(payload);
  const result = await doctor.save();
  const populated = await Doctor.findById(result._id)
    .populate("author", "name bio email")
    .populate("professor", "name email");
  res.status(201).send(populated);
};

exports.update = async (req, res) => {
  req.body.tags = parseTags(req.body);
  const { error } = handleDoctorValidation(req.body);
  if (error) return res.status(400).send({ message: error.details.map((d) => d.message).join(", ") });

  const existing = await Doctor.findById(req.params.id);
  if (!existing) return res.status(404).send({ message: "Doctor not found." });

  if (req.user.role !== "admin" && !canModifyDoctor(req.user, existing)) {
    return res.status(403).send({ message: "Access denied." });
  }

  const payload = buildDoctorFromBody(req);
  if (req.user.role === "doctor") payload.professor = existing.professor || req.user._id;

  const doctor = await Doctor.findByIdAndUpdate(req.params.id, payload, { new: true })
    .populate("author", "name bio email")
    .populate("professor", "name email");

  res.status(200).send(doctor);
};

exports.setPublished = async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);
  if (!doctor) return res.status(404).send({ message: "Doctor not found." });
  if (typeof req.body.isPublished !== "boolean") return res.status(400).send({ message: "isPublished must be a boolean." });

  doctor.isPublished = req.body.isPublished;
  await doctor.save();

  const populated = await Doctor.findById(doctor._id).populate("author", "name bio email").populate("professor", "name email");
  res.send(populated);
};

exports.delete = async (req, res) => {
  const existing = await Doctor.findById(req.params.id);
  if (!existing) return res.status(404).send({ message: "Doctor not found." });
  if (req.user.role === "doctor" && !canModifyDoctor(req.user, existing)) return res.status(403).send({ message: "Access denied." });

  const doctor = await Doctor.findByIdAndDelete(req.params.id);
  await Enrollment.deleteMany({ doctor: doctor._id });
  res.status(200).send(doctor);
};

exports.getMyBookings = async (req, res) => {
  try {
    const doctors = await Doctor.find({ professor: req.user._id });
    const doctorIds = doctors.map(d => d._id);

    const bookings = await Enrollment.find({ doctor: { $in: doctorIds } })
      .populate("patient", "name email phone")
      .populate("doctor", "title")
      .sort("-purchasedAt");
      
    res.status(200).send(bookings);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};