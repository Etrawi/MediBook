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
  category: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author' },
  availability: [availabilitySchema],
  location: {
    type: { type: String, default: 'Point' },
    coordinates: [Number]
  }
});

doctorSchema.index({ location: '2dsphere' });
const Doctor = mongoose.model('Doctor', doctorSchema);

module.exports = { Doctor };