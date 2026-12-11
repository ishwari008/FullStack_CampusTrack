
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminTimetable() {
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState([]);
  const [timetables, setTimetables] = useState([]);

  const [subjectId, setSubjectId] = useState("");
  const [day, setDay] = useState("Monday");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [room, setRoom] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const headers = {
    Authorization: `Bearer ${token}`
  };

  const fetchData = async () => {
    try {
      const [subjectResponse, timetableResponse] =
        await Promise.all([
          axios.get(
            "http://localhost:5000/api/admin/subjects",
            { headers }
          ),
          axios.get(
            "http://localhost:5000/api/admin/timetable",
            { headers }
          )
        ]);

      setSubjects(subjectResponse.data);
      setTimetables(timetableResponse.data);
    } catch (error) {
      setMessage("Unable to load timetable data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/admin/timetable",
        {
          subjectId,
          day,
          startTime,
          endTime,
          room
        },
        { headers }
      );

      setMessage(response.data.message);

      setSubjectId("");
      setStartTime("");
      setEndTime("");
      setRoom("");

      fetchData();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to add timetable"
      );
    }
  };

  const deleteEntry = async (id) => {
    if (!window.confirm("Delete this timetable entry?")) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/admin/timetable/${id}`,
        { headers }
      );

      setMessage("Timetable entry deleted");
      fetchData();
    } catch (error) {
      setMessage("Unable to delete timetable entry");
    }
  };

  return (
    <div className="timetable-page">
      <h1>📅 Admin Timetable Management</h1>

      <button onClick={() => navigate("/admin")}>
        Back to Dashboard
      </button>

      <form className="timetable-form" onSubmit={handleSubmit}>
        <h2>Add Timetable</h2>

        <label>Select Subject</label>
        <select
          value={subjectId}
          onChange={(e) => setSubjectId(e.target.value)}
          required
        >
          <option value="">Choose Subject</option>

          {subjects.map((subject) => (
            <option key={subject._id} value={subject._id}>
              {subject.subjectName} ({subject.subjectCode}) -
              {subject.department} {subject.year} {subject.section}
            </option>
          ))}
        </select>

        <label>Day</label>
        <select
          value={day}
          onChange={(e) => setDay(e.target.value)}
        >
          {[
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
          ].map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <label>Start Time</label>
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          required
        />

        <label>End Time</label>
        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          required
        />

        <label>Room Number</label>
        <input
          type="text"
          placeholder="Example: Room 101"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
        />

        <button type="submit">Add Timetable</button>
      </form>

      {message && <p>{message}</p>}

      <h2>College Timetable</h2>

      <div className="timetable-list">
        {timetables.map((item) => (
          <div className="timetable-card" key={item._id}>
            <h3>{item.subject?.subjectName}</h3>
            <p>Code: {item.subject?.subjectCode}</p>
            <p>Day: {item.day}</p>
            <p>
              Time: {item.startTime} - {item.endTime}
            </p>
            <p>Teacher: {item.teacher?.name}</p>
            <p>Room: {item.room || "Not assigned"}</p>
            <p>
              Class: {item.department} - {item.year} - {item.section}
            </p>

            <button onClick={() => deleteEntry(item._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminTimetable;
