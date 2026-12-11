
const express = require("express");
const router = express.Router();

const {
  getMyAttendance,
  getMyTimetable
} = require("../controllers/studentController");

const {
  protect,
  studentOnly
} = require("../middleware/authMiddleware");

router.use(protect, studentOnly);

router.get("/attendance", getMyAttendance);
router.get("/timetable", protect, studentOnly, getMyTimetable);

module.exports = router;
