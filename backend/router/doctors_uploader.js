const multer = require("multer");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname); 
  },
});

const fileFilter = (req, file, cb) => {
  if (
    file.mimetype === "image/jpeg" ||
    file.mimetype === "image/png" ||
    file.mimetype === "image/jpg" ||
    file.mimetype === "image/webp"
  ) {
    cb(null, true); 
  } else {
    cb(new Error("Invalid file type"), false); 
  }
};


const upload = multer({
    storage: storage,
    fileFilter: fileFilter
});

const doctorImagesUpload = upload.fields([
  { name: "doctorCover", maxCount: 1 },
  { name: "doctorSliderImages", maxCount: 20 },
]);

module.exports = { upload, doctorImagesUpload };