const express = require("express");
const jwt = require("jsonwebtoken");
const Joi = require("joi");
const auth = require("../middleware/auth");
const authController = require("../controllers/authController");
const asyncHandler = require("express-async-handler");
const router = express.Router();

router.post("/login", authController.login);

router.post("/logout", auth, authController.logout);
module.exports = router;
