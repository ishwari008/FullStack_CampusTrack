

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api/teacher";

// Get today's date in YYYY-MM-DD format
const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

function TeacherAttendance() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [date, setDate] = useState(getTodayDate());
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [studentLoading, setStudentLoading] = useState(false);

  const headers = {
    Authorization: `Bearer ${token}`
  };

  // Load teacher's assigned subjects
  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        if (!token) {
          setMessage("Please login again.");
          navigate("/login");
          return;
        }

        const response = await axios.get(`${API}/subjects`, {
          headers
        });

        setSubjects(response.data);
      } catch (error) {
        console.error("Fetch Subjects Error:", error);

        setMessage(
          error.response?.data?.message || "Unable to load subjects."
        );
      }
    };

    fetchSubjects();
  }, []);

  // Load students when subject changes
  const handleSubjectChange = async (subjectId) => {
    setSelectedSubject(subjectId);
    setStudents([]);
    setAttendance({});
    setMessage("");

    if (!subjectId) {
      return;
    }

    try {
      setStudentLoading(true);

      const response = await axios.get(
        `${API}/subjects/${subjectId}/students`,
        { headers }
      );

      const studentList = response.data;
      setStudents(studentList);

      // Set all students as Present by default
      const initialAttendance = {};

      studentList.forEach((student) => {
        initialAttendance[student._id] = "Present";
      });

      setAttendance(initialAttendance);

      if (studentList.length === 0) {
        setMessage("No students found for this subject's class.");
      }
    } catch (error) {
      console.error("Fetch Students Error:", error);

      setMessage(
        error.response?.data?.message || "Unable to load students."
      );
    } finally {
      setStudentLoading(false);
    }
  };

  // Change attendance status
  const handleAttendanceChange = (studentId, status) => {
    setAttendance((previous) => ({
      ...previous,
      [studentId]: status
    }));
  };

  // Save attendance
  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!selectedSubject) {
      setMessage("Please select a subject.");
      return;
    }

    if (!date) {
      setMessage("Please select a date.");
      return;
    }

    if (students.length === 0) {
      setMessage("No students available to mark attendance.");
      return;
    }

    try {
      setLoading(true);

      const records = students.map((student) => ({
        studentId: student._id,
        status: attendance[student._id] || "Present"
      }));

      const response = await axios.post(
        `${API}/attendance`,
        {
          subjectId: selectedSubject,
          date,
          records
        },
        { headers }
      );

      setMessage(
        response.data.message || "Attendance saved successfully!"
      );
    } catch (error) {
      console.error("Save Attendance Error:", error);

      setMessage(
        error.response?.data?.message || "Failed to save attendance."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="attendance-page">
      <div className="attendance-header">
        <h1>Teacher Attendance</h1>

        <button onClick={() => navigate("/teacher")}>
          Back to Dashboard
        </button>
      </div>

      <div className="attendance-card">
        <h2>Mark Student Attendance</h2>

        {/* Select Subject */}
        <label>Select Subject</label>

        <select
          value={selectedSubject}
          onChange={(e) => handleSubjectChange(e.target.value)}
        >
          <option value="">-- Select Subject --</option>

          {subjects.map((subject) => (
            <option key={subject._id} value={subject._id}>
              {subject.subjectName} ({subject.subjectCode})
            </option>
          ))}
        </select>

        {/* Select Date */}
        <label>Select Date</label>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {/* Messages */}
        {message && (
          <p className="attendance-message">
            {message}
          </p>
        )}

        {/* Loading Students */}
        {studentLoading && <p>Loading students...</p>}

        {/* Student Attendance Table */}
        {!studentLoading && students.length > 0 && (
          <form onSubmit={handleSubmit}>
            <h3>Student List ({students.length})</h3>

            <div className="attendance-table-wrapper">
              <table className="attendance-table">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Student ID</th>
                    <th>Attendance</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map((student) => (
                    <tr key={student._id}>
                      <td>{student.name}</td>

                      <td>
                        {student.studentId || "Not provided"}
                      </td>

                      <td>
                        <select
                          value={attendance[student._id] || "Present"}
                          onChange={(e) =>
                            handleAttendanceChange(
                              student._id,
                              e.target.value
                            )
                          }
                        >
                          <option value="Present">Present</option>
                          <option value="Absent">Absent</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save Attendance"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default TeacherAttendance;
