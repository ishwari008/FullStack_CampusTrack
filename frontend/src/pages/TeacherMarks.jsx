
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api/teacher";

function TeacherMarks() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const headers = {
    Authorization: `Bearer ${token}`
  };

  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [students, setStudents] = useState([]);

  const [examName, setExamName] = useState("");
  const [maxMarks, setMaxMarks] = useState("100");
  const [marks, setMarks] = useState({});

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Load assigned subjects
  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const response = await axios.get(`${API}/subjects`, {
          headers
        });

        setSubjects(response.data);
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Unable to load subjects"
        );
      }
    };

    fetchSubjects();
  }, []);

  // Load students for selected subject
  const handleSubjectChange = async (subjectId) => {
    setSelectedSubject(subjectId);
    setStudents([]);
    setMarks({});
    setMessage("");

    if (!subjectId) return;

    try {
      const response = await axios.get(
        `${API}/subjects/${subjectId}/students`,
        { headers }
      );

      setStudents(response.data);

      const initialMarks = {};

      response.data.forEach((student) => {
        initialMarks[student._id] = "";
      });

      setMarks(initialMarks);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load students"
      );
    }
  };

  // Change marks
  const handleMarksChange = (studentId, value) => {
    setMarks((previous) => ({
      ...previous,
      [studentId]: value
    }));
  };

  // Upload marks
  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!selectedSubject || students.length === 0) {
      setMessage("Please select a subject with students.");
      return;
    }

    if (!examName.trim()) {
      setMessage("Please enter an exam name.");
      return;
    }

    const maximum = Number(maxMarks);

    if (!Number.isFinite(maximum) || maximum <= 0) {
      setMessage("Maximum marks must be greater than zero.");
      return;
    }

    const records = students.map((student) => ({
      studentId: student._id,
      marksObtained: Number(marks[student._id])
    }));

    const invalidMarks = students.some((student) => {
      const value = marks[student._id];

      return (
        value === "" ||
        !Number.isFinite(Number(value)) ||
        Number(value) < 0 ||
        Number(value) > maximum
      );
    });

    if (invalidMarks) {
      setMessage(
        `Enter valid marks between 0 and ${maximum} for every student.`
      );
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/marks/upload",
        {
          subjectId: selectedSubject,
          examName,
          maxMarks: maximum,
          records
        },
        { headers }
      );

      setMessage(response.data.message);

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to upload marks"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="marks-page">

      <div className="marks-header">
        <h1>📝 Upload Student Marks</h1>

        <button onClick={() => navigate("/teacher")}>
          Back to Dashboard
        </button>
      </div>

      <div className="marks-card">

        <h2>Examination Details</h2>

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

        <label>Exam Name</label>

        <input
          type="text"
          placeholder="Example: Internal Test 1"
          value={examName}
          onChange={(e) => setExamName(e.target.value)}
        />

        <label>Maximum Marks</label>

        <input
          type="number"
          min="1"
          value={maxMarks}
          onChange={(e) => setMaxMarks(e.target.value)}
        />

        {message && (
          <p className="marks-message">{message}</p>
        )}

        {students.length > 0 && (
          <form onSubmit={handleSubmit}>

            <h2>Student Marks ({students.length})</h2>

            <div className="attendance-table-wrapper">
              <table className="attendance-table">

                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Student ID</th>
                    <th>Marks Obtained</th>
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
                        <input
                          type="number"
                          min="0"
                          max={maxMarks}
                          step="any"
                          placeholder="Enter marks"
                          value={marks[student._id] ?? ""}
                          onChange={(e) =>
                            handleMarksChange(
                              student._id,
                              e.target.value
                            )
                          }
                          required
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Uploading..." : "Upload Marks"}
            </button>

          </form>
        )}

        {selectedSubject && students.length === 0 && (
          <p>No students found for this subject.</p>
        )}

      </div>
    </div>
  );
}

export default TeacherMarks;
