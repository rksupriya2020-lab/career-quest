
import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function SavedJobs() {
  const [search, setSearch] = useState("");

  const [savedJobs, setSavedJobs] = useState([
    {
      id: 1,
      role: "Java Developer Intern",
      company: "Tech Solutions",
      location: "Bangalore",
      type: "Internship",
      salary: "₹15,000/month",
      skills: ["Java", "Spring Boot", "MySQL"],
      savedDate: "26 Nov 2026",
    },
    {
      id: 2,
      role: "Frontend Developer",
      company: "Innovate Labs",
      location: "Chennai",
      type: "Full Time",
      salary: "₹4–6 LPA",
      skills: ["React", "JavaScript", "CSS"],
      savedDate: "24 Nov 2026",
    },
    {
      id: 3,
      role: "Software Engineer",
      company: "NextGen Technologies",
      location: "Coimbatore",
      type: "Full Time",
      salary: "₹5–7 LPA",
      skills: ["Java", "SQL", "DSA"],
      savedDate: "22 Nov 2026",
    },
    {
      id: 4,
      role: "Python Developer Intern",
      company: "CloudTech",
      location: "Remote",
      type: "Internship",
      salary: "₹12,000/month",
      skills: ["Python", "Django", "API"],
      savedDate: "20 Nov 2026",
    },
  ]);

  const removeJob = (id) => {
    setSavedJobs((previousJobs) =>
      previousJobs.filter((job) => job.id !== id)
    );
  };

  const filteredJobs = savedJobs.filter((job) =>
    `${job.role} ${job.company} ${job.skills.join(" ")}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar />

        <main className="dashboard-content saved-jobs-page">

          <section className="saved-jobs-header">
            <div>
              <span className="page-label">YOUR CAREER COLLECTION</span>
              <h1>Saved Jobs</h1>
              <p>
                Keep your favourite opportunities organised and
                revisit them whenever you are ready to apply.
              </p>
            </div>
            <div className="saved-jobs-header-icon">🔖</div>
          </section>

          <section className="saved-jobs-overview">
            <div>
              <span>🔖</span>
              <div>
                <h2>{savedJobs.length}</h2>
                <p>Saved Opportunities</p>
              </div>
            </div>

            <div>
              <span>💼</span>
              <div>
                <h2>
                  {savedJobs.filter((job) => job.type === "Internship").length}
                </h2>
                <p>Internships</p>
              </div>
            </div>

            <div>
              <span>🏢</span>
              <div>
                <h2>
                  {savedJobs.filter((job) => job.type === "Full Time").length}
                </h2>
                <p>Full-Time Jobs</p>
              </div>
            </div>
          </section>

          <section className="saved-jobs-section">

            <div className="saved-jobs-heading">
              <div>
                <h2>Your Saved Opportunities</h2>
                <p>Jobs you have bookmarked for future applications.</p>
              </div>
            </div>

            <div className="saved-jobs-search">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search saved jobs, companies or skills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="saved-jobs-grid">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <article className="saved-job-card" key={job.id}>

                    <div className="saved-job-top">
                      <div className="saved-company-icon">
                        {job.company.charAt(0)}
                      </div>
                      <span className="saved-job-type">{job.type}</span>
                    </div>

                    <h3>{job.role}</h3>
                    <p className="saved-company-name">{job.company}</p>

                    <div className="saved-job-info">
                      <span>📍 {job.location}</span>
                      <span>💰 {job.salary}</span>
                    </div>

                    <div className="saved-job-skills">
                      {job.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>

                    <div className="saved-job-date">
                      Saved on {job.savedDate}
                    </div>

                    <div className="saved-job-actions">
                      <button
                        className="remove-saved-button"
                        onClick={() => removeJob(job.id)}
                      >
                        Remove
                      </button>

                      <button
                        className="saved-apply-button"
                        onClick={() =>
                          alert("Application feature will be connected soon!")
                        }
                      >
                        Apply Now →
                      </button>
                    </div>

                  </article>
                ))
              ) : (
                <div className="saved-jobs-empty">
                  <span>🔖</span>
                  <h3>No saved jobs found</h3>
                  <p>
                    Search for another job or explore opportunities
                    to build your saved collection.
                  </p>
                </div>
              )}
            </div>

          </section>

        </main>
      </div>
    </div>
  );
}

export default SavedJobs;
