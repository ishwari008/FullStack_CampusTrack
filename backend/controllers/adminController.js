
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const Attendance = require("../models/Attendance");

// Add student or teacher
const createUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      studentId,
      department,
      year,
      section,
      employeeId
    } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    if (!["student", "teacher"].includes(role)) {
      return res.status(400).json({
        message: "Invalid user role"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters"
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      studentId: role === "student" ? studentId : undefined,
      department,
      year: role === "student" ? year : undefined,
      section: role === "student" ? section : undefined,
      employeeId: role === "teacher" ? employeeId : undefined
    });

    res.status(201).json({
      message: `${role} created successfully`,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        studentId: newUser.studentId,
        department: newUser.department,
        year: newUser.year,
        section: newUser.section,
        employeeId: newUser.employeeId
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get students or teachers
const getUsers = async (req, res) => {
  try {
    const { role } = req.query;

    if (!["student", "teacher"].includes(role)) {
      return res.status(400).json({
        message: "Select student or teacher"
      });
    }

    const users = await User.find({ role })
      .select("-password")
      .sort({ createdAt: -1 });

    res.json(users);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Delete student or teacher
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (!["student", "teacher"].includes(user.role)) {
      return res.status(403).json({
        message: "Cannot delete this account"
      });
    }

    await user.deleteOne();

    res.json({
      message: "User deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getAttendanceReport = async (req, res) => {
  try {
    const { department, year, section } = req.query;

    const attendanceRecords = await Attendance.find()
      .populate("subject", "subjectName subjectCode department year section")
      .populate("teacher", "name employeeId")
      .populate("records.student", "name email studentId")
      .sort({ date: -1 });

    // Apply department, year and section filters
    const filteredRecords = attendanceRecords.filter((record) => {
      const subject = record.subject;

      if (!subject) return false;

      if (department && subject.department !== department) return false;
      if (year && subject.year !== year) return false;
      if (section && subject.section !== section) return false;

      return true;
    });

    let totalPresent = 0;
    let totalAbsent = 0;

    filteredRecords.forEach((record) => {
      record.records.forEach((studentRecord) => {
        if (studentRecord.status === "Present") {
          totalPresent++;
        } else if (studentRecord.status === "Absent") {
          totalAbsent++;
        }
      });
    });

    res.status(200).json({
      totalSessions: filteredRecords.length,
      totalPresent,
      totalAbsent,
      totalStudentsMarked: totalPresent + totalAbsent,
      attendanceRecords: filteredRecords
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to generate attendance report",
      error: error.message
    });
  }
};


module.exports = {
  createUser,
  getUsers,
  deleteUser,
  getAttendanceReport
};
