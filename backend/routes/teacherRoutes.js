
const express = require("express");
const router = express.Router();

const {
  getTeacherSubjects,
  getSubjectStudents,
  saveAttendance,
  getMyTimetable
} = require("../controllers/teacherController");

const {
  protect,
  teacherOnly
} = require("../middleware/authMiddleware");

router.use(protect, teacherOnly);

router.get("/subjects", getTeacherSubjects);
router.get("/subjects/:subjectId/students", getSubjectStudents);
router.post("/attendance", saveAttendance);
router.get("/timetable", getMyTimetable);
module.exports = router;
