
const Marks = require("../models/Marks");
const Subject = require("../models/Subject");
const User = require("../models/User");

// Teacher uploads marks
const uploadMarks = async (req, res) => {
  try {
    const { subjectId, examName, maxMarks, records } = req.body;

    if (
      !subjectId ||
      !examName?.trim() ||
      !Number.isFinite(Number(maxMarks)) ||
      Number(maxMarks) <= 0 ||
      !Array.isArray(records) ||
      records.length === 0
    ) {
      return res.status(400).json({
        message: "Please provide all examination details"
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

    const students = await User.find({
      role: "student",
      department: subject.department,
      year: subject.year,
      section: subject.section
    }).select("_id");

    const validIds = new Set(
      students.map(student => student._id.toString())
    );

    const submittedIds = new Set();

    for (const record of records) {
      const studentId = String(record.studentId);
      const marks = Number(record.marksObtained);

      if (
        !validIds.has(studentId) ||
        submittedIds.has(studentId) ||
        !Number.isFinite(marks) ||
        marks < 0 ||
        marks > Number(maxMarks)
      ) {
        return res.status(400).json({
          message: "Invalid student or marks value"
        });
      }

      submittedIds.add(studentId);
    }

    if (submittedIds.size !== validIds.size) {
      return res.status(400).json({
        message: "Please enter marks for every student in the class"
      });
    }

    const result = await Marks.create({
      subject: subjectId,
      teacher: req.user._id,
      examName: examName.trim(),
      maxMarks: Number(maxMarks),
      records: records.map(record => ({
        student: record.studentId,
        marksObtained: Number(record.marksObtained)
      }))
    });

    res.status(201).json({
      message: "Marks uploaded successfully!",
      result
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Marks for this subject and exam already exist"
      });
    }

    res.status(500).json({
      message: error.message
    });
  }
};

// Student views their own marks
const getMyMarks = async (req, res) => {
  try {
    const results = await Marks.find({
      "records.student": req.user._id
    })
      .populate("subject", "subjectName subjectCode")
      .sort({ date: -1 });

    const myMarks = [];

    results.forEach(result => {
      const studentRecord = result.records.find(
        record =>
          record.student.toString() === req.user._id.toString()
      );

      if (!studentRecord || !result.subject) return;

      const percentage = Number(
        (
          (studentRecord.marksObtained / result.maxMarks) * 100
        ).toFixed(2)
      );

      myMarks.push({
        examName: result.examName,
        subjectName: result.subject.subjectName,
        subjectCode: result.subject.subjectCode,
        marksObtained: studentRecord.marksObtained,
        maxMarks: result.maxMarks,
        percentage,
        date: result.date
      });
    });

    res.json(myMarks);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  uploadMarks,
  getMyMarks
};
