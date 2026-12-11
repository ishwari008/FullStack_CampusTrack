
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function StudentLeave() {
  const navigate = useNavigate();

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");
  const [leaves, setLeaves] = useState([]);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const headers = {
    Authorization: `Bearer ${token}`
  };

  const fetchLeaves = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/leaves/my-leaves",
        { headers }
      );

      setLeaves(response.data);
    } catch (error) {
      setMessage("Unable to load leave applications");
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/leaves/apply",
        {
          fromDate,
          toDate,
          reason
        },
        { headers }
      );

      setMessage(response.data.message);

      setFromDate("");
      setToDate("");
      setReason("");

      fetchLeaves();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Application failed"
      );
    }
  };

  return (
    <div className="leave-page">
      <h1>📩 Student Leave Application</h1>

      <button onClick={() => navigate("/student")}>
        Back to Dashboard
      </button>

      <form onSubmit={handleSubmit} className="leave-form">
        <label>From Date</label>
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          required
        />

        <label>To Date</label>
        <input
          type="date"
          value={toDate}
          min={fromDate || undefined}
          onChange={(e) => setToDate(e.target.value)}
          required
        />

        <label>Reason for Leave</label>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Enter your leave reason"
          required
        />

        <button type="submit">Submit Application</button>
      </form>

      {message && <p>{message}</p>}

      <h2>My Leave History</h2>

      {leaves.length === 0 ? (
        <p>No leave applications submitted yet.</p>
      ) : (
        <div className="leave-list">
          {leaves.map((leave) => (
            <div className="leave-card" key={leave._id}>
              <h3>{leave.reason}</h3>

              <p>
                From: {new Date(leave.fromDate).toLocaleDateString()}
              </p>

              <p>
                To: {new Date(leave.toDate).toLocaleDateString()}
              </p>

              <p>
                Status: <strong>{leave.status}</strong>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StudentLeave;
