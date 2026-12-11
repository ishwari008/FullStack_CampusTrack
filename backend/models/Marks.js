
const mongoose = require("mongoose");

const marksSchema = new mongoose.Schema(
  {
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: true
    },

    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    examName: {
      type: String,
      required: true,
      trim: true
    },

    maxMarks: {
      type: Number,
      required: true,
      min: 1
    },

    date: {
      type: Date,
      default: Date.now
    },

    records: [
      {
        student: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true
        },

        marksObtained: {
          type: Number,
          required: true,
          min: 0
        }
      }
    ]
  },
  { timestamps: true }
);

// One result per subject and exam name
marksSchema.index(
  { subject: 1, examName: 1 },
  { unique: true }
);

module.exports = mongoose.model("Marks", marksSchema);
