
const Subject = require("../models/Subject");
const User = require("../models/User");

// Add a subject
const addSubject = async (req, res) => {
  try {
    const {
      subjectName,
      subjectCode,
      department,
      year,
      section,
      teacher
    } = req.body;

    if (
      !subjectName ||
      !subjectCode ||
      !department ||
      !year ||
      !section ||
      !teacher
    ) {
      return res.status(400).json({
        message: "Please fill all subject details"
      });
    }

    const teacherExists = await User.findOne({
      _id: teacher,
      role: "teacher"
    });

    if (!teacherExists) {
      return res.status(400).json({
        message: "Select a valid teacher"
      });
    }

    const subject = await Subject.create({
      subjectName,
      subjectCode,
      department,
      year,
      section,
      teacher
    });

    const savedSubject = await Subject.findById(
      subject._id
    ).populate("teacher", "name email employeeId");

    res.status(201).json({
      message: "Subject added successfully",
      subject: savedSubject
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "This subject is already added for this class"
      });
    }

    res.status(500).json({
      message: error.message
    });
  }
};

// View all subjects
const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find()
      .populate("teacher", "name email employeeId")
      .sort({ createdAt: -1 });

    res.json(subjects);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Delete subject
const deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findById(
      req.params.id
    );

    if (!subject) {
      return res.status(404).json({
        message: "Subject not found"
      });
    }

    await subject.deleteOne();

    res.json({
      message: "Subject deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  addSubject,
  getSubjects,
  deleteSubject
};
