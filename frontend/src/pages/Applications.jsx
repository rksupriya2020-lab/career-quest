
import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Applications() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const applications = [
    {
      company: "Tech Solutions",
      role: "Java Developer Intern",
      location: "Bangalore",
      appliedDate: "26 Nov 2026",
      status: "Shortlisted",
      nextStep: "Technical Interview",
      interviewDate: "30 Nov 2026",
    },
    {
      company: "Innovate Labs",
      role: "Frontend Developer",
      location: "Chennai",
      appliedDate: "24 Nov 2026",
      status: "Under Review",
      nextStep: "Awaiting Response",
      interviewDate: "Not Scheduled",
    },
    {
      company: "NextGen Technologies",
      role: "Software Engineer",
      location: "Coimbatore",
      appliedDate: "22 Nov 2026",
      status: "Applied",
      nextStep: "Application Submitted",
      interviewDate: "Not Scheduled",
    },
    {
      company: "CloudTech",
      role: "Python Developer Intern",
      location: "Remote",
      appliedDate: "20 Nov 2026",
      status: "Interview Scheduled",
      nextStep: "HR Interview",
      interviewDate: "29 Nov 2026",
    },
    {
      company: "Creative Studio",
      role: "UI/UX Design Intern",
      location: "Chennai",
      appliedDate: "18 Nov 2026",
      status: "Rejected",
      nextStep: "Application Closed",
      interviewDate: "Not Scheduled",
    },
  ];

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.company.toLowerCase().includes(search.toLowerCase()) ||
      application.role.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || application.status === filter;

    return matchesSearch && matchesFilter;
  });

  const getStatusClass = (status) => {
    return status.toLowerCase().replaceAll(" ", "-");
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar />

        <main className="dashboard-content applications-page">

          <section className="applications-header">
            <div>
              <span className="page-label">APPLICATION MANAGEMENT</span>
              <h1>My Applications</h1>
              <p>
                Monitor your job applications and stay updated on every
                stage of your recruitment journey.
              </p>
            </div>
            <div className="applications-header-icon">📄</div>
          </section>

          <section className="application-stats">
            <div className="application-stat-card">
              <span className="application-stat-icon purple">📨</span>
              <div>
                <h2>{applications.length}</h2>
                <p>Total Applications</p>
              </div>
            </div>

            <div className="application-stat-card">
              <span className="application-stat-icon blue">⏳</span>
              <div>
                <h2>
                  {applications.filter(
                    (item) => item.status === "Under Review"
                  ).length}
                </h2>
                <p>Under Review</p>
              </div>
            </div>

            <div className="application-stat-card">
              <span className="application-stat-icon green">⭐</span>
              <div>
                <h2>
                  {applications.filter(
                    (item) => item.status === "Shortlisted"
                  ).length}
                </h2>
                <p>Shortlisted</p>
              </div>
            </div>

            <div className="application-stat-card">
              <span className="application-stat-icon orange">🎤</span>
              <div>
                <h2>
                  {applications.filter(
                    (item) => item.status === "Interview Scheduled"
                  ).length}
                </h2>
                <p>Interviews</p>
              </div>
            </div>
          </section>

          <section className="applications-panel">

            <div className="applications-panel-heading">
              <div>
                <h2>Application History</h2>
                <p>View and track all your submitted applications.</p>
              </div>
              <span className="application-count">
                {filteredApplications.length} Records
              </span>
            </div>

            <div className="application-controls">
              <div className="application-search">
                <span>🔍</span>
                <input
                  type="text"
                  placeholder="Search company or job role..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Applied">Applied</option>
                <option value="Under Review">Under Review</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Interview Scheduled">
                  Interview Scheduled
                </option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="applications-list">
              {filteredApplications.length > 0 ? (
                filteredApplications.map((application, index) => (
                  <article className="application-card" key={index}>

                    <div className="application-company-icon">
                      {application.company.charAt(0)}
                    </div>

                    <div className="application-main-details">
                      <h3>{application.role}</h3>
                      <p>{application.company}</p>
                      <span>📍 {application.location}</span>
                    </div>

                    <div className="application-date">
                      <span>APPLIED ON</span>
                      <strong>{application.appliedDate}</strong>
                    </div>

                    <div className="application-status-section">
                      <span className="application-label">STATUS</span>
                      <span
                        className={`application-status-badge ${getStatusClass(
                          application.status
                        )}`}
                      >
                        {application.status}
                      </span>
                    </div>

                    <div className="application-next-step">
                      <span>NEXT STEP</span>
                      <strong>{application.nextStep}</strong>
                      <small>{application.interviewDate}</small>
                    </div>

                  </article>
                ))
              ) : (
                <div className="applications-empty">
                  <span>📂</span>
                  <h3>No applications found</h3>
                  <p>Try changing your search or status filter.</p>
                </div>
              )}
            </div>

          </section>

          <section className="application-tip">
            <span>💡</span>
            <div>
              <h3>Application Tracking Tip</h3>
              <p>
                Check your application status regularly and prepare for
                interviews in advance. Keep your resume and skills updated.
              </p>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}

export default Applications;
