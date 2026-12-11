
const express = require("express");

const router = express.Router();

const {
  createUser,
  getUsers,
  deleteUser,
  getAttendanceReport
} = require("../controllers/adminController");

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");

router.use(protect, adminOnly);

router.post("/users", createUser);

router.get("/users", getUsers);

router.delete("/users/:id", deleteUser);

router.get("/attendance-report", getAttendanceReport);

module.exports = router;
