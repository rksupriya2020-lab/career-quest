
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import SystemBanner from "../components/SystemBanner";

function Dashboard() {
  const jobs = [
    {
      role: "Java Developer Intern",
      company: "Tech Solutions",
      location: "Bangalore",
      type: "Internship",
      salary: "₹15,000/month",
    },
    {
      role: "Frontend Developer",
      company: "Innovate Labs",
      location: "Chennai",
      type: "Full Time",
      salary: "₹4–6 LPA",
    },
    {
      role: "Software Engineer",
      company: "NextGen Technologies",
      location: "Coimbatore",
      type: "Full Time",
      salary: "₹5–7 LPA",
    },
  ];

  const activities = [
    {
      company: "Tech Solutions",
      role: "Java Developer Intern",
      status: "Shortlisted",
      date: "26 Nov 2026",
    },
    {
      company: "Innovate Labs",
      role: "Frontend Developer",
      status: "Under Review",
      date: "24 Nov 2026",
    },
    {
      company: "NextGen Technologies",
      role: "Software Engineer",
      status: "Applied",
      date: "22 Nov 2026",
    },
  ];

  return (
    <div className="app-container">
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar />

        <main className="dashboard-content">

          {/* Welcome Section */}
          <SystemBanner />

          <section className="dashboard-heading">
            <div>
              <h1>Dashboard Overview</h1>
              <p>Track your career journey and explore new opportunities.</p>
            </div>
            <span className="dashboard-date">Academic Year 2026–27</span>
          </section>

          {/* Statistics */}
          <section className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon purple">💼</div>
              <div>
                <p>Available Jobs</p>
                <h2>128</h2>
                <span>Opportunities to explore</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon blue">📄</div>
              <div>
                <p>Applications</p>
                <h2>12</h2>
                <span>Total applications submitted</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">⭐</div>
              <div>
                <p>Shortlisted</p>
                <h2>4</h2>
                <span>Applications shortlisted</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">🔖</div>
              <div>
                <p>Saved Jobs</p>
                <h2>8</h2>
                <span>Jobs saved for later</span>
              </div>
            </div>

          </section>

          {/* Main Dashboard Sections */}
          <section className="dashboard-main-grid">

            {/* Recommended Jobs */}
            <div className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h2>Recommended Jobs</h2>
                  <p>Opportunities matching your career interests</p>
                </div>
                <a href="/jobs">View All</a>
              </div>

              <div className="recommended-jobs">
                {jobs.map((job, index) => (
                  <div className="recommended-job" key={index}>
                    <div className="company-logo">
                      {job.company.charAt(0)}
                    </div>

                    <div className="job-details">
                      <h3>{job.role}</h3>
                      <p>{job.company}</p>
                      <div className="job-meta">
                        <span>📍 {job.location}</span>
                        <span>• {job.type}</span>
                      </div>
                    </div>

                    <div className="job-action">
                      <strong>{job.salary}</strong>
                      <a href="/jobs">Explore</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Profile Completion */}
            <div className="dashboard-panel profile-panel">
              <div className="panel-heading">
                <div>
                  <h2>Profile Strength</h2>
                  <p>Improve your profile to attract recruiters</p>
                </div>
              </div>

              <div className="profile-progress">
                <div className="progress-circle">
                  <span>75%</span>
                </div>
              </div>

              <h3>Good Progress!</h3>
              <p className="profile-message">
                Your profile is 75% complete. Add your projects and resume
                to improve your visibility.
              </p>

              <a href="/profile" className="profile-button">
                Complete Profile
              </a>
            </div>

          </section>

          {/* Application Activity */}
          <section className="dashboard-panel activity-panel">
            <div className="panel-heading">
              <div>
                <h2>Recent Applications</h2>
                <p>Keep track of your latest job applications</p>
              </div>
              <a href="/applications">View All</a>
            </div>

            <div className="activity-table">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Job Position</th>
                    <th>Application Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {activities.map((item, index) => (
                    <tr key={index}>
                      <td>{item.company}</td>
                      <td>{item.role}</td>
                      <td>{item.date}</td>
                      <td>
                        <span className={`application-status ${item.status.toLowerCase().replace(" ", "-")}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Career Activities */}
          <section className="dashboard-panel career-panel">
            <div className="panel-heading">
              <div>
                <h2>Career Development</h2>
                <p>Take the next step towards your dream career</p>
              </div>
            </div>

            <div className="career-activities">
              <div className="career-item">
                <span>🎯</span>
                <div>
                  <h3>Career Assessment</h3>
                  <p>Discover careers matching your strengths.</p>
                  <a href="/guidance">Explore Guidance →</a>
                </div>
              </div>

              <div className="career-item">
                <span>📚</span>
                <div>
                  <h3>Skill Development</h3>
                  <p>Identify skills needed for your target role.</p>
                  <a href="/guidance">View Learning Roadmap →</a>
                </div>
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}

export default Dashboard;
