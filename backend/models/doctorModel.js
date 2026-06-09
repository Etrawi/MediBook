const mongoose = require('mongoose');

const availabilitySchema = new mongoose.Schema({
  day: { type: String, enum: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
  startTime: String,
  endTime: String,
  slotDuration: { type: Number, default: 30 }
});

const doctorSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  category: { type: String, required: true },
  rank: { 
    type: String, 
    enum: ['Intern', 'Resident', 'Specialist', 'Senior Specialist', 'Consultant', 'Senior Consultant', 'Professor'],
    default: 'Specialist' 
  },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author', required: true },
  professor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  tags: [String],
  isPublished: { type: Boolean, default: false },
  doctorCover: String,
  availability: [availabilitySchema],
  location: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] }
  }
}, { timestamps: true });

doctorSchema.index({ location: '2dsphere' });

const Doctor = mongoose.model('Doctor', doctorSchema);

function handleDoctorValidation(doctor) {
  return { error: null }; 
}

module.exports = { Doctor, handleDoctorValidation };