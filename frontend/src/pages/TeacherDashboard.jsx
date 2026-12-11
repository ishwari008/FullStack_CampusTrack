

import React from "react";
import { useNavigate } from "react-router-dom";

function TeacherDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <div className="dashboard">
      <h1>👨‍🏫 Teacher Dashboard</h1>

      <h2>Welcome, {user?.name || "Teacher"}</h2>

      <div className="dashboard-cards">

        {/* Attendance Card */}
        <div
          className="card"
          onClick={() => navigate("/teacher/attendance")}
          style={{ cursor: "pointer" }}
        >
          <h3>📋 Upload Attendance</h3>
          <p>Mark student attendance</p>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate("/teacher/attendance");
            }}
          >
            Mark Attendance
          </button>
        </div>

        {/* Marks Card */}
        <div
          className="card"
          onClick={() => navigate("/teacher/marks")}
          style={{ cursor: "pointer" }}
        >
          <h3>📊 Upload Marks</h3>
          <p>Add student examination marks</p>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate("/teacher/marks");
            }}
          >
            Upload Marks
          </button>
        </div>

        {/* Leave Approvals Card */}
        <div
          className="card"
          onClick={() => navigate("/teacher/leave")}
          style={{ cursor: "pointer" }}
        >
          <h3>📩 Leave Approvals</h3>
          <p>Review student leave applications</p>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate("/teacher/leave");
            }}
          >
            View Applications
          </button>
        </div>

      </div>
      <button onClick={() => navigate("/teacher/timetable")}>
  📅 View My Timetable
</button>


      {/* Logout */}
      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default TeacherDashboard;
