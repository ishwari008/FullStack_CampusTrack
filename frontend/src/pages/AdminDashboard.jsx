
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api/admin";

function AdminDashboard() {
  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [role, setRole] = useState("student");
  const [users, setUsers] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    studentId: "",
    employeeId: "",
    department: "",
    year: "",
    section: ""
  });

  const [subjectForm, setSubjectForm] = useState({
    subjectName: "",
    subjectCode: "",
    department: "",
    year: "",
    section: "",
    teacher: ""
  });

  const headers = {
    Authorization: `Bearer ${token}`
  };

  // Fetch students or teachers
  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        `${API}/users?role=${role}`,
        { headers }
      );

      setUsers(response.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not load users"
      );
    }
  };

  // Fetch all teachers
  const fetchTeachers = async () => {
    try {
      const response = await axios.get(
        `${API}/users?role=teacher`,
        { headers }
      );

      setTeachers(response.data);
    } catch (error) {
      setMessage("Could not load teachers");
    }
  };

  // Fetch all subjects
  const fetchSubjects = async () => {
    try {
      const response = await axios.get(
        `${API}/subjects`,
        { headers }
      );

      setSubjects(response.data);
    } catch (error) {
      setMessage("Could not load subjects");
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchTeachers();
    fetchSubjects();
  }, [role]);

  // Handle user form
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add student or teacher
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        `${API}/users`,
        { ...form, role },
        { headers }
      );

      setMessage(`${role} added successfully!`);

      setForm({
        name: "",
        email: "",
        password: "",
        studentId: "",
        employeeId: "",
        department: "",
        year: "",
        section: ""
      });

      fetchUsers();
      fetchTeachers();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to add user"
      );
    }
  };

  // Delete student or teacher
  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `${API}/users/${id}`,
        { headers }
      );

      setMessage("User deleted successfully!");
      fetchUsers();
      fetchTeachers();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Delete failed"
      );
    }
  };

  // Handle subject form
  const handleSubjectChange = (e) => {
    setSubjectForm({
      ...subjectForm,
      [e.target.name]: e.target.value
    });
  };

  // Add subject
  const handleSubjectSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${API}/subjects`,
        subjectForm,
        { headers }
      );

      setMessage(response.data.message);

      setSubjectForm({
        subjectName: "",
        subjectCode: "",
        department: "",
        year: "",
        section: "",
        teacher: ""
      });

      fetchSubjects();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not add subject"
      );
    }
  };

  // Delete subject
  const deleteSubject = async (id) => {
    if (!window.confirm("Delete this subject?")) return;

    try {
      await axios.delete(
        `${API}/subjects/${id}`,
        { headers }
      );

      setMessage("Subject deleted successfully");
      fetchSubjects();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not delete subject"
      );
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <div className="admin-page">

      {/* Header */}
      <header className="admin-header">
        <div>
          <h1>🎓 CampusConnect</h1>
          <p>Admin Management Panel</p>
        </div>

        <button onClick={logout}>Logout</button>
      </header>

      <h2>Welcome, {user?.name || "Admin"}</h2>

      <div className="admin-content">

        {/* Add Student / Teacher */}
        <section className="admin-form">
          <h2>Add Student / Teacher</h2>

          <form onSubmit={handleSubmit}>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>

            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Temporary Password"
              value={form.password}
              onChange={handleChange}
              minLength="6"
              required
            />

            {role === "student" && (
              <>
                <input
                  name="studentId"
                  placeholder="Student ID"
                  value={form.studentId}
                  onChange={handleChange}
                  required
                />

                <input
                  name="year"
                  placeholder="Year (Example: 2nd Year)"
                  value={form.year}
                  onChange={handleChange}
                />

                <input
                  name="section"
                  placeholder="Section"
                  value={form.section}
                  onChange={handleChange}
                />
              </>
            )}

            {role === "teacher" && (
              <input
                name="employeeId"
                placeholder="Employee ID"
                value={form.employeeId}
                onChange={handleChange}
                required
              />
            )}

            <input
              name="department"
              placeholder="Department"
              value={form.department}
              onChange={handleChange}
            />

            <button type="submit">
              Add {role}
            </button>

          </form>

          {message && <p>{message}</p>}
        </section>

        {/* Manage Users */}
        <section className="admin-list">
          <h2>Manage Users</h2>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="student">Students</option>
            <option value="teacher">Teachers</option>
          </select>

          {users.length === 0 ? (
            <p>No {role}s found.</p>
          ) : (
            users.map((item) => (
              <div className="user-item" key={item._id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.email}</p>

                  <p>
                    {role === "student"
                      ? `Student ID: ${item.studentId}`
                      : `Employee ID: ${item.employeeId}`}
                  </p>

                  <p>Department: {item.department}</p>

                  {role === "student" && (
                    <p>
                      Year: {item.year} | Section: {item.section}
                    </p>
                  )}
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteUser(item._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>

        {/* Timetable Management */}
        <section className="admin-form">
          <h2>📅 Timetable Management</h2>
          <p>Create and manage class timetables.</p>

          <button
            onClick={() => navigate("/admin/timetable")}
          >
            Manage Timetable
          </button>
        </section>

      </div>

      {/* Subject Management */}
      <section className="subject-section">

        <h2>📚 Subject Management</h2>

        <form
          className="subject-form"
          onSubmit={handleSubjectSubmit}
        >

          <input
            name="subjectName"
            placeholder="Subject Name"
            value={subjectForm.subjectName}
            onChange={handleSubjectChange}
            required
          />

          <input
            name="subjectCode"
            placeholder="Subject Code"
            value={subjectForm.subjectCode}
            onChange={handleSubjectChange}
            required
          />

          <input
            name="department"
            placeholder="Department (CSE, ECE...)"
            value={subjectForm.department}
            onChange={handleSubjectChange}
            required
          />

          <select
            name="year"
            value={subjectForm.year}
            onChange={handleSubjectChange}
            required
          >
            <option value="">Select Year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>

          <select
            name="section"
            value={subjectForm.section}
            onChange={handleSubjectChange}
            required
          >
            <option value="">Select Section</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>

          <select
            name="teacher"
            value={subjectForm.teacher}
            onChange={handleSubjectChange}
            required
          >
            <option value="">Assign Teacher</option>

            {teachers.map((teacher) => (
              <option
                key={teacher._id}
                value={teacher._id}
              >
                {teacher.name}
              </option>
            ))}
          </select>

          <button type="submit">
            Add Subject
          </button>

        </form>

        <h3>Available Subjects</h3>

        {subjects.length === 0 ? (
          <p>No subjects added yet.</p>
        ) : (
          subjects.map((subject) => (
            <div
              className="subject-item"
              key={subject._id}
            >
              <div>
                <h3>{subject.subjectName}</h3>

                <p>Code: {subject.subjectCode}</p>

                <p>
                  {subject.department} | {subject.year} |
                  Section {subject.section}
                </p>

                <p>
                  Teacher: {subject.teacher?.name || "Unassigned"}
                </p>
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteSubject(subject._id)}
              >
                Delete
              </button>
              <button onClick={() => navigate("/admin/attendance-report")}>
  📊 View Attendance Reports
</button>
            </div>
          ))
        )}

      </section>

    </div>
  );
}

export default AdminDashboard;
