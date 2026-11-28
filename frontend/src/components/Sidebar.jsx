
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>My Workspace</h3>

      <ul>
        <li><Link to="/">🏠 Dashboard</Link></li>
        <li><Link to="/jobs">💼 Job Opportunities</Link></li>
        <li><Link to="/guidance">🎯 Career Guidance</Link></li>
        <li><Link to="/saved">🔖 Saved Jobs</Link></li>
        <li><Link to="/applications">📄 My Applications</Link></li>
        <li><Link to="/profile">👤 My Profile</Link></li>
      </ul>
    </aside>
  );
}

export default Sidebar;
