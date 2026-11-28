
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">CareerQuest</Link>
      </div>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/jobs">Jobs</Link>
        <Link to="/guidance">Career Guidance</Link>
      </div>

      <div className="nav-profile">
        <span>Welcome, Student</span>
        <div className="profile-icon">S</div>
      </div>
    </nav>
  );
}

export default Navbar;
