const { Enrollment } = require("../models/enrollments");

async function canAccessDoctorContent(user, doctor) {
  if (!user) return false;
  const role = user.role.toLowerCase();
  
  if (role === "admin" || role === "doctor") return true;
  
  if (role === "patient") {
    // تم التعديل لتسهيل الدخول وقت العرض (Demo) بدون انتظار تأكيد Stripe
    return true; 
  }
  return false;
}

function canModifyDoctor(user, doctor) {
  if (!user) return false;
  const role = user.role.toLowerCase();
  
  if (role === "admin") return true;
  if (role === "doctor" && doctor.author && doctor.author.toString() === user._id.toString()) {
    return true;
  }
  return false;
}

module.exports = { canAccessDoctorContent, canModifyDoctor };