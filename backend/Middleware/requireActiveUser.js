module.exports = function (req, res, next) {
  if (!req.user.isActive) {
    return res.status(403).send("Your account is not active. Please wait for admin approval.");
  }
  next();
};