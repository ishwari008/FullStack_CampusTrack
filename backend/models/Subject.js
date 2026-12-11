
const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema(
  {
    subjectName: {
      type: String,
      required: true,
      trim: true
    },

    subjectCode: {
      type: String,
      required: true,
      trim: true,
      uppercase: true
    },

    department: {
      type: String,
      required: true
    },

    year: {
      type: String,
      required: true
    },

    section: {
      type: String,
      required: true
    },

    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

subjectSchema.index(
  {
    subjectCode: 1,
    department: 1,
    year: 1,
    section: 1
  },
  { unique: true }
);

module.exports = mongoose.model("Subject", subjectSchema);
