
const Attendance = require("../models/Attendance");
const Timetable = require("../models/Timetable");

// Get logged-in student's attendance
const getMyAttendance = async (req, res) => {
  try {
    const attendanceRecords = await Attendance.find({
      "records.student": req.user._id
    })
      .populate("subject", "subjectName subjectCode")
      .sort({ date: -1 });

    const subjectSummary = {};
    const myRecords = [];

    attendanceRecords.forEach((attendance) => {
      const studentRecord = attendance.records.find(
        (record) =>
          record.student.toString() === req.user._id.toString()
      );

      if (!studentRecord || !attendance.subject) {
        return;
      }

      const subjectId = attendance.subject._id.toString();

      if (!subjectSummary[subjectId]) {
        subjectSummary[subjectId] = {
          subjectId,
          subjectName: attendance.subject.subjectName,
          subjectCode: attendance.subject.subjectCode,
          totalClasses: 0,
          attendedClasses: 0,
          absentClasses: 0,
          percentage: 0
        };
      }

      const summary = subjectSummary[subjectId];

      summary.totalClasses += 1;

      if (studentRecord.status === "Present") {
        summary.attendedClasses += 1;
      } else {
        summary.absentClasses += 1;
      }

      myRecords.push({
        subjectName: attendance.subject.subjectName,
        subjectCode: attendance.subject.subjectCode,
        date: attendance.date,
        status: studentRecord.status
      });
    });

    const subjects = Object.values(subjectSummary);

    subjects.forEach((subject) => {
      subject.percentage = Number(
        (
          (subject.attendedClasses / subject.totalClasses) * 100
        ).toFixed(2)
      );

      subject.warning = subject.percentage < 75;
    });

    const totalClasses = subjects.reduce(
      (sum, subject) => sum + subject.totalClasses,
      0
    );

    const attendedClasses = subjects.reduce(
      (sum, subject) => sum + subject.attendedClasses,
      0
    );

    const absentClasses = subjects.reduce(
      (sum, subject) => sum + subject.absentClasses,
      0
    );

    const overallPercentage = totalClasses
      ? Number(((attendedClasses / totalClasses) * 100).toFixed(2))
      : 0;

    res.json({
      studentName: req.user.name,
      totalClasses,
      attendedClasses,
      absentClasses,
      overallPercentage,
      subjects,
      records: myRecords
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getMyTimetable = async (req, res) => {
  try {
    const timetable = await Timetable.find({
      department: req.user.department,
      year: req.user.year,
      section: req.user.section
    })
      .populate("subject", "subjectName subjectCode")
      .populate("teacher", "name employeeId")
      .sort({ day: 1, startTime: 1 });

    res.status(200).json(timetable);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch student timetable",
      error: error.message
    });
  }
};


module.exports = {
  getMyAttendance,
  getMyTimetable
};