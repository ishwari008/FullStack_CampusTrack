
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ["admin", "teacher", "student"],
      required: true
    },

    studentId: {
      type: String,
      default: ""
    },

    employeeId: {
      type: String,
      default: ""
    },

    department: {
      type: String,
      default: ""
    },

    year: {
      type: String,
      default: ""
    },

    section: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
