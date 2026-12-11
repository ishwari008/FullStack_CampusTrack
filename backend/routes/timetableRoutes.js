
const express = require("express");
const router = express.Router();

const {
  addTimetable,
  getAllTimetables,
  deleteTimetable
} = require("../controllers/timetableController");

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");

router.use(protect, adminOnly);

router.post("/", addTimetable);
router.get("/", getAllTimetables);
router.delete("/:id", deleteTimetable);

module.exports = router;
