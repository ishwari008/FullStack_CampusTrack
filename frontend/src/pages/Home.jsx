
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>🎓 CampusConnect</h1>

      <h2>Welcome to Your College Portal</h2>

      <p>
        Manage attendance, marks and academic
        activities in one place.
      </p>

      <div className="home-buttons">
        <Link to="/login">
          <button>Login</button>
        </Link>

        <Link to="/register">
          <button className="register-btn">
            Register
          </button>
        </Link>
      </div>

      <div className="home-cards">
        <div className="card">
          <h3>👨‍💼 Admin</h3>
          <p>Manage college activities</p>
        </div>

        <div className="card">
          <h3>👨‍🏫 Teacher</h3>
          <p>Upload attendance and marks</p>
        </div>

        <div className="card">
          <h3>🎓 Student</h3>
          <p>View attendance and results</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
