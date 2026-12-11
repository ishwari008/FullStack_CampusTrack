
import { useEffect, useState } from "react";
import axios from "axios";

function StudentResult() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/marks/my-marks",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setResults(
          Array.isArray(response.data)
            ? response.data
            : response.data.results || []
        );
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load results"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  const totalObtained = results.reduce(
    (total, item) => total + Number(item.marksObtained || 0),
    0
  );

  const totalMaximum = results.reduce(
    (total, item) => total + Number(item.maxMarks || 0),
    0
  );

  const overallPercentage =
    totalMaximum > 0
      ? ((totalObtained / totalMaximum) * 100).toFixed(2)
      : 0;

  const getGrade = (percentage) => {
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B";
    if (percentage >= 60) return "C";
    if (percentage >= 50) return "D";
    return "F";
  };

  if (loading) {
    return <h2>Loading your results...</h2>;
  }

  return (
    <div className="student-result-container">
      <h1>🎓 My Academic Results</h1>

      {error && <p className="result-error">{error}</p>}

      {results.length === 0 ? (
        <div className="no-results">
          <h2>📚 No Results Available</h2>
          <p>Your teachers have not uploaded your marks yet.</p>
        </div>
      ) : (
        <>
          <div className="result-summary">
            <div className="result-card">
              <h3>Total Subjects / Exams</h3>
              <h2>{results.length}</h2>
            </div>

            <div className="result-card">
              <h3>Marks Obtained</h3>
              <h2>{totalObtained}</h2>
            </div>

            <div className="result-card">
              <h3>Maximum Marks</h3>
              <h2>{totalMaximum}</h2>
            </div>

            <div className="result-card">
              <h3>Overall Percentage</h3>
              <h2>{overallPercentage}%</h2>
            </div>

            <div className="result-card">
              <h3>Overall Grade</h3>
              <h2>{getGrade(Number(overallPercentage))}</h2>
            </div>
          </div>

          <h2>Subject-wise Results</h2>

          <div className="result-table-wrapper">
            <table className="result-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Exam</th>
                  <th>Marks Obtained</th>
                  <th>Maximum Marks</th>
                  <th>Percentage</th>
                  <th>Grade</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {results.map((item, index) => {
                  const percentage =
                    item.percentage ??
                    (Number(item.maxMarks) > 0
                      ? (Number(item.marksObtained) /
                          Number(item.maxMarks)) * 100
                      : 0);

                  return (
                    <tr key={item._id || index}>
                      <td>
                        {item.subject?.subjectName || "Subject"}
                      </td>

                      <td>{item.examName || "Exam"}</td>

                      <td>{item.marksObtained}</td>

                      <td>{item.maxMarks}</td>

                      <td>
                        {Number(percentage).toFixed(2)}%
                      </td>

                      <td>{getGrade(Number(percentage))}</td>

                      <td>
                        {item.date
                          ? new Date(item.date).toLocaleDateString()
                          : "-"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

export default StudentResult;
