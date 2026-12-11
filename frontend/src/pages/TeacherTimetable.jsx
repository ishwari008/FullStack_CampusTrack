
import { useEffect, useState } from "react";
import axios from "axios";

function TeacherTimetable() {
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"
  ];

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/teacher/timetable",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setTimetable(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load timetable"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTimetable();
  }, []);

  const sortedTimetable = [...timetable].sort((a, b) => {
    const dayDifference = days.indexOf(a.day) - days.indexOf(b.day);
    return dayDifference || a.startTime.localeCompare(b.startTime);
  });

  if (loading) return <h2>Loading timetable...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="timetable-container">
      <h1>📅 My Teaching Timetable</h1>

      {sortedTimetable.length === 0 ? (
        <p>No classes have been assigned to you yet.</p>
      ) : (
        <div className="timetable-grid">
          {sortedTimetable.map((item) => (
            <div className="timetable-card" key={item._id}>
              <h2>{item.day}</h2>

              <p>
                <strong>Subject:</strong>{" "}
                {item.subject?.subjectName}
              </p>

              <p>
                <strong>Subject Code:</strong>{" "}
                {item.subject?.subjectCode}
              </p>

              <p>
                <strong>Department:</strong> {item.department}
              </p>

              <p>
                <strong>Year:</strong> {item.year}
              </p>

              <p>
                <strong>Section:</strong> {item.section}
              </p>

              <p>
                <strong>Time:</strong>{" "}
                {item.startTime} - {item.endTime}
              </p>

              <p>
                <strong>Room:</strong> {item.room || "Not assigned"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TeacherTimetable;
