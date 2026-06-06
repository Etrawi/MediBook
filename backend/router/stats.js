const express = require("express");
const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");
const statsController = require("../controllers/statsController");

const router = express.Router();

router.get("/admin", auth, authorize("admin"), statsController.admin);
router.get("/doctor", auth, authorize("doctor", "admin"), statsController.doctor);
router.get("/patient", auth, authorize("patient"), statsController.patient);

module.exports = router;