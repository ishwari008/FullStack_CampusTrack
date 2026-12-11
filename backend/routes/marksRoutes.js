
const express = require("express");
const router = express.Router();

const {
  uploadMarks,
  getMyMarks
} = require("../controllers/marksController");

const {
  protect,
  teacherOnly,
  studentOnly
} = require("../middleware/authMiddleware");

// Teacher uploads marks
router.post(
  "/upload",
  protect,
  teacherOnly,
  uploadMarks
);

// Student views own marks
router.get(
  "/my-marks",
  protect,
  studentOnly,
  getMyMarks
);

module.exports = router;
