

const express = require("express");
const router = express.Router();

const {
  applyLeave,
  getMyLeaves,
  getTeacherLeaves,
  updateLeaveStatus
} = require("../controllers/leaveController");

const {
  protect,
  studentOnly,
  teacherOnly
} = require("../middleware/authMiddleware");

// Student routes
router.post("/apply", protect, studentOnly, applyLeave);
router.get("/my-leaves", protect, studentOnly, getMyLeaves);

// Teacher routes
router.get("/teacher", protect, teacherOnly, getTeacherLeaves);

router.put(
  "/teacher/:id",
  protect,
  teacherOnly,
  updateLeaveStatus
);

module.exports = router;
