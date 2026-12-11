
const Timetable = require("../models/Timetable");
const Subject = require("../models/Subject");

// Add timetable entry
const addTimetable = async (req, res) => {
  try {
    const {
      subjectId,
      day,
      startTime,
      endTime,
      room
    } = req.body;

    if (!subjectId || !day || !startTime || !endTime) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    const subject = await Subject.findById(subjectId);

    if (!subject) {
      return res.status(404).json({
        message: "Subject not found"
      });
    }

    if (endTime <= startTime) {
      return res.status(400).json({
        message: "End time must be after start time"
      });
    }

    const conflict = await Timetable.findOne({
      department: subject.department,
      year: subject.year,
      section: subject.section,
      day,
      startTime: { $lt: endTime },
      endTime: { $gt: startTime }
    });

    if (conflict) {
      return res.status(409).json({
        message: "This class already has a timetable entry during that time"
      });
    }

    const timetable = await Timetable.create({
      department: subject.department,
      year: subject.year,
      section: subject.section,
      subject: subject._id,
      teacher: subject.teacher,
      day,
      startTime,
      endTime,
      room
    });

    res.status(201).json({
      message: "Timetable added successfully",
      timetable
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Admin views all timetable entries
const getAllTimetables = async (req, res) => {
  try {
    const timetables = await Timetable.find()
      .populate("subject", "subjectName subjectCode")
      .populate("teacher", "name email")
      .sort({ day: 1, startTime: 1 });

    res.json(timetables);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Delete timetable entry
const deleteTimetable = async (req, res) => {
  try {
    const timetable = await Timetable.findByIdAndDelete(req.params.id);

    if (!timetable) {
      return res.status(404).json({
        message: "Timetable entry not found"
      });
    }

    res.json({
      message: "Timetable entry deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  addTimetable,
  getAllTimetables,
  deleteTimetable
};
