const express = require("express");
const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");
const doctorsController = require("../controllers/doctorsController");
const { doctorImagesUpload } = require("./doctors_uploader");

const router = express.Router();

router.get("/", doctorsController.getAll);
router.get("/mine", [auth, authorize("doctor", "admin")], doctorsController.getMine);
router.get("/my-appointments", auth, doctorsController.getMyBookings);
router.post("/get-slots", doctorsController.getAvailableSlots);

router.get("/:id/learn", auth, doctorsController.getLearn);
router.get("/:id", doctorsController.getById);

router.post(
  "/",
  [auth, authorize("admin", "doctor"), doctorImagesUpload],
  doctorsController.create
);
router.put(
  "/:id",
  [auth, authorize("admin", "doctor"), doctorImagesUpload],
  doctorsController.update
);
router.patch(
  "/:id/publish",
  [auth, authorize("admin")],
  doctorsController.setPublished
);
router.delete(
  "/:id",
  [auth, authorize("admin", "doctor")],
  doctorsController.delete
);

module.exports = router;