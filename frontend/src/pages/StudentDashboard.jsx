

import React from "react";
import { useNavigate } from "react-router-dom";

function StudentDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <div className="dashboard">

      <h1>🎓 Student Dashboard</h1>

      <h2>Welcome, {user?.name || "Student"}</h2>

      <div className="dashboard-cards">

        {/* Attendance */}
        <div
          className="card"
          onClick={() => navigate("/student/attendance")}
          style={{ cursor: "pointer" }}
        >
          <h3>📊 My Attendance</h3>
          <p>Check subject-wise attendance</p>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate("/student/attendance");
            }}
          >
            View My Attendance
          </button>
        </div>

        {/* Marks */}
       
<div
  className="card"
  onClick={() => navigate("/student/marks")}
  style={{ cursor: "pointer" }}
>
  <h3>📝 My Marks</h3>
  <p>View your examination marks</p>

  <button
    onClick={(e) => {
      e.stopPropagation();
      navigate("/student/marks");
    }}
  >
    View My Marks
  </button>
</div>


        

        {/* Leave Application */}
        
<div
  className="card"
  onClick={() => navigate("/student/leave")}
  style={{ cursor: "pointer" }}
>
  <h3>📩 Leave Application</h3>
  <p>Apply for leave and check application status</p>

  <button
    onClick={(e) => {
      e.stopPropagation();
      navigate("/student/leave");
    }}
  >
    Apply for Leave
  </button>
</div>
<button onClick={() => navigate("/student/timetable")}>
  📅 View My Timetable
</button>
<button onClick={() => navigate("/student/result")}>
  🎓 View My Result
</button>


      </div>

      <button onClick={logout}>
        Logout
      </button>

    </div>
  );
}

export default StudentDashboard;
