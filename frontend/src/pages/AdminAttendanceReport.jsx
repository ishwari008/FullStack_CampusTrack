
import { useEffect, useState } from "react";
import axios from "axios";

function AdminAttendanceReport() {
  const [report, setReport] = useState({
    totalSessions: 0,
    totalPresent: 0,
    totalAbsent: 0,
    totalStudentsMarked: 0,
    attendanceRecords: []
  });

  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [section, setSection] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchReport = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/admin/attendance-report",
        {
          headers: {
            Authorization: `Bearer ${token}`
          },
          params: {
            department,
            year,
            section
          }
        }
      );

      setReport(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load attendance report"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  const clearFilters = () => {
    setDepartment("");
    setYear("");
    setSection("");
  };

  const getPercentage = () => {
    if (report.totalStudentsMarked === 0) return 0;

    return (
      (report.totalPresent / report.totalStudentsMarked) * 100
    ).toFixed(1);
  };

  return (
    <div className="attendance-report-container">
      <h1>📊 College Attendance Report</h1>

      <div className="report-filters">
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="MECH">MECH</option>
          <option value="CIVIL">CIVIL</option>
        </select>

        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
        >
          <option value="">All Years</option>
          <option value="1">1st Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
        </select>

        <select
          value={section}
          onChange={(e) => setSection(e.target.value)}
        >
          <option value="">All Sections</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
        </select>

        <button onClick={fetchReport}>
          Apply Filters
        </button>

        <button onClick={clearFilters}>
          Clear Filters
        </button>
      </div>

      {error && <p className="report-error">{error}</p>}

      <div className="report-summary">
        <div className="report-card">
          <h3>Total Sessions</h3>
          <h2>{report.totalSessions}</h2>
        </div>

        <div className="report-card">
          <h3>Present</h3>
          <h2>{report.totalPresent}</h2>
        </div>

        <div className="report-card">
          <h3>Absent</h3>
          <h2>{report.totalAbsent}</h2>
        </div>

        <div className="report-card">
          <h3>Attendance Percentage</h3>
          <h2>{getPercentage()}%</h2>
        </div>
      </div>

      <h2>Attendance Details</h2>

      {loading ? (
        <p>Loading attendance report...</p>
      ) : report.attendanceRecords.length === 0 ? (
        <p>No attendance records found.</p>
      ) : (
        <div className="report-table-wrapper">
          <table className="report-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Subject</th>
                <th>Department</th>
                <th>Year</th>
                <th>Section</th>
                <th>Teacher</th>
                <th>Student</th>
                <th>Student ID</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {report.attendanceRecords.map((record) =>
                record.records.map((studentRecord, index) => (
                  <tr key={`${record._id}-${index}`}>
                    <td>
                      {new Date(record.date).toLocaleDateString()}
                    </td>

                    <td>{record.subject?.subjectName || "-"}</td>
                    <td>{record.subject?.department || "-"}</td>
                    <td>{record.subject?.year || "-"}</td>
                    <td>{record.subject?.section || "-"}</td>
                    <td>{record.teacher?.name || "-"}</td>
                    <td>{studentRecord.student?.name || "Student deleted"}</td>
                    <td>{studentRecord.student?.studentId || "-"}</td>

                    <td>
                      <span
                        className={
                          studentRecord.status === "Present"
                            ? "status-present"
                            : "status-absent"
                        }
                      >
                        {studentRecord.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminAttendanceReport;
