
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function TeacherLeave() {
  const [leaves, setLeaves] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const headers = {
    Authorization: `Bearer ${token}`
  };

  const fetchLeaves = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/leaves/teacher",
        { headers }
      );

      setLeaves(response.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load applications"
      );
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/leaves/teacher/${id}`,
        { status },
        { headers }
      );

      setMessage(response.data.message);
      fetchLeaves();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to update status"
      );
    }
  };

  return (
    <div className="leave-page">
      <h1>📩 Student Leave Approvals</h1>

      <button onClick={() => navigate("/teacher")}>
        Back to Dashboard
      </button>

      {message && <p>{message}</p>}

      {leaves.length === 0 ? (
        <h3>No leave applications found.</h3>
      ) : (
        <div className="leave-list">
          {leaves.map((leave) => (
            <div className="leave-card" key={leave._id}>
              <h3>{leave.student?.name}</h3>

              <p>Email: {leave.student?.email}</p>

              <p>
                Class: {leave.student?.department} -
                {leave.student?.year} - {leave.student?.section}
              </p>

              <p>Reason: {leave.reason}</p>

              <p>
                From: {new Date(leave.fromDate).toLocaleDateString()}
              </p>

              <p>
                To: {new Date(leave.toDate).toLocaleDateString()}
              </p>

              <p>
                Status: <strong>{leave.status}</strong>
              </p>

              {leave.status === "Pending" && (
                <div>
                  <button
                    onClick={() => updateStatus(leave._id, "Approved")}
                  >
                    ✅ Approve
                  </button>

                  <button
                    onClick={() => updateStatus(leave._id, "Rejected")}
                  >
                    ❌ Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TeacherLeave;
