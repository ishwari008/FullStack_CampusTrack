
const Leave = require("../models/Leave");

// Student applies for leave
const applyLeave = async (req, res) => {
  try {
    const { fromDate, toDate, reason } = req.body;

    if (!fromDate || !toDate || !reason?.trim()) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    const start = new Date(fromDate);
    const end = new Date(toDate);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime()) ||
      end < start
    ) {
      return res.status(400).json({
        message: "Please enter valid leave dates"
      });
    }

    const leave = await Leave.create({
      student: req.user._id,
      fromDate: start,
      toDate: end,
      reason: reason.trim()
    });

    res.status(201).json({
      message: "Leave application submitted successfully",
      leave
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Student views their own leave applications
const getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({
      student: req.user._id
    }).sort({ createdAt: -1 });

    res.json(leaves);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const Subject = require("../models/Subject");
const User = require("../models/User");

// Teacher views leave applications from assigned classes
const getTeacherLeaves = async (req, res) => {
  try {
    const subjects = await Subject.find({
      teacher: req.user._id
    });

    const classConditions = subjects.map((subject) => ({
      department: subject.department,
      year: subject.year,
      section: subject.section
    }));

    if (classConditions.length === 0) {
      return res.json([]);
    }

    const students = await User.find({
      role: "student",
      $or: classConditions
    }).select("_id");

    const studentIds = students.map((student) => student._id);

    const leaves = await Leave.find({
      student: { $in: studentIds }
    })
      .populate("student", "name email studentId department year section")
      .sort({ createdAt: -1 });

    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Teacher approves or rejects a leave application
const updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid leave status"
      });
    }

    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({
        message: "Leave application not found"
      });
    }

    const student = await User.findById(leave.student);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    const assignedSubject = await Subject.findOne({
      teacher: req.user._id,
      department: student.department,
      year: student.year,
      section: student.section
    });

    if (!assignedSubject) {
      return res.status(403).json({
        message: "You are not assigned to this student's class"
      });
    }

    leave.status = status;
    await leave.save();

    res.json({
      message: `Leave ${status.toLowerCase()} successfully`,
      leave
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports.getTeacherLeaves = getTeacherLeaves;
module.exports.updateLeaveStatus = updateLeaveStatus;


module.exports = {
  applyLeave,
  getMyLeaves,
  getTeacherLeaves,
  updateLeaveStatus
};
