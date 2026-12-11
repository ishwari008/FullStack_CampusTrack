
const Subject = require("../models/Subject");
const User = require("../models/User");
const Attendance = require("../models/Attendance");
const Timetable = require("../models/Timetable");

// Get subjects assigned to logged-in teacher
const getTeacherSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({
      teacher: req.user._id
    });

    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get students belonging to selected subject
const getSubjectStudents = async (req, res) => {
  try {
    const subject = await Subject.findOne({
      _id: req.params.subjectId,
      teacher: req.user._id
    });

    if (!subject) {
      return res.status(404).json({
        message: "Subject not found or not assigned to you."
      });
    }

    // Normalize values to avoid differences in spaces and letter case.
    const normalize = (value) =>
      String(value || "").trim().toLowerCase();

    // Treat "2", "2nd" and "2nd Year" as the same year.
    const normalizeYear = (value) =>
      normalize(value)
        .replace(/(st|nd|rd|th)?\s*year/g, "")
        .replace(/(st|nd|rd|th)/g, "")
        .trim();

    const allStudents = await User.find({
      role: "student"
    }).select("name email studentId department year section");

    const students = allStudents.filter((student) => {
      return (
        normalize(student.department) === normalize(subject.department) &&
        normalizeYear(student.year) === normalizeYear(subject.year) &&
        normalize(student.section) === normalize(subject.section)
      );
    });

    return res.status(200).json(students);
  } catch (error) {
    console.error("Get Subject Students Error:", error);

    return res.status(500).json({
      message: "Unable to load students",
      error: error.message
    });
  }
};


// Save attendance
const saveAttendance = async (req, res) => {
  try {
    const { subjectId, date, records } = req.body;

    if (!subjectId || !date || !Array.isArray(records) || records.length === 0) {
      return res.status(400).json({
        message: "Please provide subject, date and attendance records"
      });
    }

    const subject = await Subject.findOne({
      _id: subjectId,
      teacher: req.user._id
    });

    if (!subject) {
      return res.status(404).json({
        message: "Subject not found or not assigned to you"
      });
    }

    // Normalize date to avoid timezone-related duplicate dates
    const attendanceDate = new Date(`${date}T00:00:00.000Z`);

    if (Number.isNaN(attendanceDate.getTime())) {
      return res.status(400).json({ message: "Invalid date" });
    }

    // Check that each student belongs to this subject's class
    const students = await User.find({
      role: "student",
      department: subject.department,
      year: subject.year,
      section: subject.section
    }).select("_id");

    const validIds = new Set(students.map(student => student._id.toString()));
    const submittedIds = new Set();

    for (const record of records) {
      const studentId = String(record.studentId);

      if (
        !validIds.has(studentId) ||
        submittedIds.has(studentId) ||
        !["Present", "Absent"].includes(record.status)
      ) {
        return res.status(400).json({
          message: "Invalid or duplicate student attendance record"
        });
      }

      submittedIds.add(studentId);
    }

    if (submittedIds.size !== validIds.size) {
      return res.status(400).json({
        message: "Please mark attendance for every student in this class"
      });
    }

    const attendance = await Attendance.create({
      subject: subjectId,
      teacher: req.user._id,
      date: attendanceDate,
      records: records.map(record => ({
        student: record.studentId,
        status: record.status
      }))
    });

    res.status(201).json({
      message: "Attendance saved successfully!",
      attendance
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Attendance has already been marked for this subject and date"
      });
    }

    res.status(500).json({ message: error.message });
  }
};

const getMyTimetable = async (req, res) => {
  try {
    const timetable = await Timetable.find({
      teacher: req.user._id
    })
      .populate("subject", "subjectName subjectCode")
      .populate("teacher", "name employeeId")
      .sort({ day: 1, startTime: 1 });

    res.status(200).json(timetable);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch teacher timetable",
      error: error.message
    });
  }
};


module.exports = {
  getTeacherSubjects,
  getSubjectStudents,
  saveAttendance,
  getMyTimetable
};