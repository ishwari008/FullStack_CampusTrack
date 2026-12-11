
const express = require("express");

const router = express.Router();

const {
  addSubject,
  getSubjects,
  deleteSubject
} = require("../controllers/subjectController");

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");

router.use(protect, adminOnly);

router.post("/", addSubject);

router.get("/", getSubjects);

router.delete("/:id", deleteSubject);

module.exports = router;
