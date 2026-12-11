
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import AdminDashboard from "./pages/AdminDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherAttendance from "./pages/TeacherAttendance";
import StudentAttendance from "./pages/StudentAttendance";
import TeacherMarks from "./pages/TeacherMarks";
import StudentMarks from "./pages/StudentMarks";
import StudentLeave from "./pages/StudentLeave";
import TeacherLeave from "./pages/TeacherLeave";
import AdminTimetable from "./pages/AdminTimetable";
import StudentTimetable from "./pages/StudentTimetable";
import TeacherTimetable from "./pages/TeacherTimetable";
import AdminAttendanceReport from "./pages/AdminAttendanceReport";
import StudentResult from "./pages/StudentResult";
// Protected Route
function ProtectedRoute({ children, allowedRole }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  // Check login
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Check user role
  if (user.role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Register Page */}
        <Route path="/register" element={<Register />} />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Teacher Dashboard */}
        <Route
          path="/teacher"
          element={
            <ProtectedRoute allowedRole="teacher">
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />

        {/* Student Dashboard */}
        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* Teacher Attendance Page */}
        <Route
          path="/teacher/attendance"
          element={
            <ProtectedRoute allowedRole="teacher">
              <TeacherAttendance />
            </ProtectedRoute>
          }
        />
        <Route
  path="/student/attendance"
  element={
    <ProtectedRoute allowedRole="student">
      <StudentAttendance />
    </ProtectedRoute>
  }
/>
<Route
  path="/teacher/marks"
  element={
    <ProtectedRoute allowedRole="teacher">
      <TeacherMarks />
    </ProtectedRoute>
  }
/>

<Route
  path="/student/marks"
  element={
    <ProtectedRoute allowedRole="student">
      <StudentMarks />
    </ProtectedRoute>
  }
/>

<Route
  path="/student/leave"
  element={
    <ProtectedRoute allowedRole="student">
      <StudentLeave />
    </ProtectedRoute>
  }
/>

<Route
  path="/teacher/leave"
  element={
    <ProtectedRoute allowedRole="teacher">
      <TeacherLeave />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/timetable"
  element={
    <ProtectedRoute allowedRole="admin">
      <AdminTimetable />
    </ProtectedRoute>
  }
/>
<Route
  path="/student/timetable"
  element={
    <ProtectedRoute allowedRole="student">
      <StudentTimetable />
    </ProtectedRoute>
  }
/>

<Route
  path="/teacher/timetable"
  element={
    <ProtectedRoute allowedRole="teacher">
      <TeacherTimetable />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/attendance-report"
  element={
    <ProtectedRoute allowedRole="admin">
      <AdminAttendanceReport />
    </ProtectedRoute>
  }
/>
<Route
  path="/student/result"
  element={
    <ProtectedRoute allowedRole="student">
      <StudentResult />
    </ProtectedRoute>
  }
/>





        {/* Invalid Routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}



export default App;
