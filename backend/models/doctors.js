const mongoose = require("mongoose");
const Joi = require("joi");

const doctorSchema = new mongoose.Schema({
  title: { type: String, required: true, minlength: 5, maxlength: 100 },
  description: { type: String, required: true, minlength: 25, maxlength: 1024 },
  price: {
    type: Number,
    required: function () {
      return this.isPublished;
    },
    min: 10,
    max: 2000,
    set: (v) => Math.round(v),
    get: (v) => Math.round(v),
  },
  category: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
  },
  discount: { type: Number, default: 0 },
  doctorCover: String,
  doctorSliderImages: {
    type: [String],
    default: [],
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Author",
    required: true,
  },
  professor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  tags: {
    type: [String],
    required: true,
    validate: {
      validator: function (v) {
        return v && v.length > 0;
      },
      message: "tags: At least one tag is required.",
    },
  },
  isPublished: { type: Boolean, default: false },
  dateCreated: { type: Date, default: Date.now },
});

const Doctor = mongoose.model("Doctor", doctorSchema);

function handleDoctorValidation(doctors) {
  const schema = Joi.object({
    title: Joi.string().min(5).max(100).required(),
    description: Joi.string().min(25).max(1024).required(),
    price: Joi.number().min(0).optional(),
    discount: Joi.number().min(0).optional(),
    doctorCover: Joi.string().optional().allow(""),
    doctorSliderImages: Joi.array().items(Joi.string()).optional(),
    author: Joi.string().required(),
    tags: Joi.alternatives().try(Joi.array().items(Joi.string()), Joi.string()).required(),
    isPublished: Joi.boolean().required(),
    category: Joi.string().required(), 
  });

  return schema.validate(doctors);
}

exports.Doctor = Doctor;
exports.handleDoctorValidation = handleDoctorValidation;