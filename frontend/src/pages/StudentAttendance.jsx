
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function StudentAttendance() {
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/student/attendance",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setData(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load attendance"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, []);

  if (loading) {
    return <h2 className="loading-text">Loading Attendance...</h2>;
  }

  if (error) {
    return <div className="attendance-page">
      <p>{error}</p>
      <button onClick={() => navigate("/student")}>Back</button>
    </div>;
  }

  const getColor = (percentage) => {
    return percentage < 75 ? "danger" : "success";
  };

  return (
    <div className="student-attendance-page">

      <div className="student-attendance-header">
        <div>
          <h1>📚 My Attendance</h1>
          <h3>Welcome, {data.studentName}</h3>
        </div>

        <button onClick={() => navigate("/student")}>
          Back to Dashboard
        </button>
      </div>

      {/* Overall Attendance Cards */}
      <div className="attendance-summary">

        <div className="summary-card">
          <h3>Total Classes</h3>
          <h1>{data.totalClasses}</h1>
        </div>

        <div className="summary-card present-card">
          <h3>Present Classes</h3>
          <h1>{data.attendedClasses}</h1>
        </div>

        <div className="summary-card absent-card">
          <h3>Absent Classes</h3>
          <h1>{data.absentClasses}</h1>
        </div>

        <div className="summary-card percentage-card">
          <h3>Overall Attendance</h3>
          <h1>{data.overallPercentage}%</h1>
        </div>

      </div>

      {/* Subject Wise Attendance */}
      <div className="student-attendance-content">

        <h2>Subject-wise Attendance</h2>

        {data.subjects.length === 0 ? (
          <p>No attendance records available yet.</p>
        ) : (
          <div className="subject-attendance-grid">

            {data.subjects.map((subject) => (
              <div className="subject-attendance-card" key={subject.subjectId}>

                <h3>{subject.subjectName}</h3>
                <p>Code: {subject.subjectCode}</p>

                <div className="attendance-progress">
                  <div
                    className={`progress-fill ${getColor(subject.percentage)}`}
                    style={{
                      width: `${subject.percentage}%`
                    }}
                  ></div>
                </div>

                <h2>{subject.percentage}%</h2>

                <p>Present: {subject.attendedClasses}</p>
                <p>Absent: {subject.absentClasses}</p>
                <p>Total: {subject.totalClasses}</p>

                {subject.warning && (
                  <div className="attendance-warning">
                    ⚠️ Attendance below 75%!
                  </div>
                )}

                {!subject.warning && (
                  <div className="attendance-good">
                    ✅ Attendance is good!
                  </div>
                )}

              </div>
            ))}

          </div>
        )}

      </div>

      {/* Attendance History */}
      <div className="attendance-history">

        <h2>Attendance History</h2>

        {data.records.length === 0 ? (
          <p>No attendance history found.</p>
        ) : (
          <div className="attendance-table-wrapper">
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Subject</th>
                  <th>Subject Code</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {data.records.map((record, index) => (
                  <tr key={index}>
                    <td>
                      {new Date(record.date).toLocaleDateString()}
                    </td>
                    <td>{record.subjectName}</td>
                    <td>{record.subjectCode}</td>
                    <td>
                      <span className={
                        record.status === "Present"
                          ? "status-present"
                          : "status-absent"
                      }>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </div>

    </div>
  );
}

export default StudentAttendance;
