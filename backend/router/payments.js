const express = require("express");
const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");
const paymentsController = require("../controllers/paymentsController");

const router = express.Router();

router.post("/checkout", [auth, authorize("patient")], paymentsController.createCheckout);
router.post("/verify", [auth, authorize("patient")], paymentsController.verifyCheckout);
router.get("/my-doctors", [auth, authorize("patient")], paymentsController.myDoctors);
router.get("/my-payments", [auth, authorize("patient")], paymentsController.myPayments);
router.get("/check/:doctorId", auth, paymentsController.checkEnrollment);
router.get("/admin", [auth, authorize("admin")], paymentsController.adminPayments);

module.exports = router;