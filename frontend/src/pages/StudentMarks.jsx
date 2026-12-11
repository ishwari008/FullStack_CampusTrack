
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function StudentMarks() {
  const [marks, setMarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchMarks = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/marks/my-marks",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setMarks(response.data);
      } catch (error) {
        setError(
          error.response?.data?.message || "Unable to load marks"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMarks();
  }, [token]);

  const totalObtained = marks.reduce(
    (sum, item) => sum + Number(item.marksObtained),
    0
  );

  const totalMaximum = marks.reduce(
    (sum, item) => sum + Number(item.maxMarks),
    0
  );

  const overallPercentage =
    totalMaximum > 0
      ? ((totalObtained / totalMaximum) * 100).toFixed(2)
      : "0.00";

  if (loading) return <h2>Loading marks...</h2>;

  return (
    <div className="student-marks-page">
      <h1>📝 My Examination Marks</h1>

      <button onClick={() => navigate("/student")}>
        Back to Dashboard
      </button>

      {error && <p>{error}</p>}

      <div className="marks-summary">
        <div className="marks-summary-card">
          <h3>Total Exams</h3>
          <h2>{marks.length}</h2>
        </div>

        <div className="marks-summary-card">
          <h3>Marks Obtained</h3>
          <h2>{totalObtained}</h2>
        </div>

        <div className="marks-summary-card">
          <h3>Overall Percentage</h3>
          <h2>{overallPercentage}%</h2>
        </div>
      </div>

      {marks.length === 0 ? (
        <h3>No marks uploaded yet.</h3>
      ) : (
        <div className="marks-table-container">
          <table>
            <thead>
              <tr>
                <th>Exam</th>
                <th>Subject</th>
                <th>Subject Code</th>
                <th>Obtained</th>
                <th>Maximum</th>
                <th>Percentage</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {marks.map((item, index) => (
                <tr key={index}>
                  <td>{item.examName}</td>
                  <td>{item.subjectName}</td>
                  <td>{item.subjectCode}</td>
                  <td>{item.marksObtained}</td>
                  <td>{item.maxMarks}</td>
                  <td>{Number(item.percentage).toFixed(2)}%</td>
                  <td>
                    {new Date(item.date).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentMarks;
          