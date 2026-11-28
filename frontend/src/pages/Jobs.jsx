
import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getSavedJobs, saveJob } from "../utils/SavedJobs";

function Jobs() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [savedJobs, setSavedJobs] = useState(() => getSavedJobs());

  const jobs = [
    {
      id: 1,
      role: "Java Developer Intern",
      company: "Tech Solutions",
      location: "Bangalore",
      type: "Internship",
      salary: "₹15,000/month",
      skills: ["Java", "Spring Boot", "MySQL"],
      description: "Work on backend development and enterprise applications.",
    },
    {
      id: 2,
      role: "Frontend Developer",
      company: "Innovate Labs",
      location: "Chennai",
      type: "Full Time",
      salary: "₹4–6 LPA",
      skills: ["React", "JavaScript", "CSS"],
      description: "Build responsive and modern web applications.",
    },
    {
      id: 3,
      role: "Software Engineer",
      company: "NextGen Technologies",
      location: "Coimbatore",
      type: "Full Time",
      salary: "₹5–7 LPA",
      skills: ["Java", "SQL", "DSA"],
      description: "Develop and maintain scalable software solutions.",
    },
    {
      id: 4,
      role: "Python Developer Intern",
      company: "CloudTech",
      location: "Remote",
      type: "Internship",
      salary: "₹12,000/month",
      skills: ["Python", "Django", "API"],
      description: "Learn and contribute to real-world software projects.",
    },
    {
      id: 5,
      role: "UI/UX Design Intern",
      company: "Creative Studio",
      location: "Chennai",
      type: "Internship",
      salary: "₹10,000/month",
      skills: ["Figma", "UI Design", "Prototyping"],
      description: "Create user-friendly digital experiences.",
    },
    {
      id: 6,
      role: "Data Analyst",
      company: "Data Insights",
      location: "Bangalore",
      type: "Full Time",
      salary: "₹4–5 LPA",
      skills: ["Python", "Excel", "SQL"],
      description: "Analyze data and generate meaningful business insights.",
    },
  ];

  const handleSaveJob = (job) => {
    const updatedJobs = saveJob(job);
    setSavedJobs(updatedJobs);
  };

  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      job.role.toLowerCase().includes(searchText) ||
      job.company.toLowerCase().includes(searchText) ||
      job.location.toLowerCase().includes(searchText) ||
      job.skills.some((skill) =>
        skill.toLowerCase().includes(searchText)
      );

    const matchesFilter =
      filter === "All" || job.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app-container">
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar />

        <main className="dashboard-content jobs-page">

          <section className="jobs-header">
            <div>
              <span className="page-label">CAREER OPPORTUNITIES</span>
              <h1>Find Your Dream Job</h1>
              <p>
                Discover opportunities that match your skills,
                interests and career goals.
              </p>
            </div>

            <div className="jobs-header-icon">💼</div>
          </section>

          <section className="jobs-overview">
            <div>
              <h2>{jobs.length}</h2>
              <p>Featured Opportunities</p>
            </div>

            <div>
              <h2>
                {jobs.filter((job) => job.type === "Internship").length}
              </h2>
              <p>Internship Roles</p>
            </div>

            <div>
              <h2>
                {jobs.filter((job) => job.type === "Full Time").length}
              </h2>
              <p>Full-Time Roles</p>
            </div>
          </section>

          <section className="jobs-search-panel">
            <div className="jobs-search">
              <span>🔍</span>

              <input
                type="text"
                placeholder="Search job title, company or skills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Opportunities</option>
              <option value="Internship">Internships</option>
              <option value="Full Time">Full Time</option>
            </select>
          </section>

          <div className="jobs-results-heading">
            <div>
              <h2>Available Opportunities</h2>
              <p>{filteredJobs.length} opportunities found</p>
            </div>
          </div>

          <section className="jobs-list">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => {
                const isSaved = savedJobs.some(
                  (savedJob) => savedJob.id === job.id
                );

                return (
                  <article className="job-card" key={job.id}>
                    <div className="job-card-top">
                      <div className="job-company-icon">
                        {job.company.charAt(0)}
                      </div>

                      <span className="job-type">{job.type}</span>
                    </div>

                    <h3>{job.role}</h3>

                    <p className="job-company">{job.company}</p>

                    <p className="job-description">
                      {job.description}
                    </p>

                    <div className="job-information">
                      <span>📍 {job.location}</span>
                      <span>💰 {job.salary}</span>
                    </div>

                    <div className="job-skills">
                      {job.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>

                    <div className="job-card-footer">
                      <button
                        className="save-job-button"
                        type="button"
                        disabled={isSaved}
                        onClick={() => handleSaveJob(job)}
                      >
                        {isSaved ? "✓ Saved" : "♡ Save Job"}
                      </button>

                      <button
                        className="apply-job-button"
                        type="button"
                        onClick={() =>
                          alert("Application feature will be connected soon!")
                        }
                      >
                        Apply Now →
                      </button>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="no-jobs">
                <h3>No matching jobs found</h3>
                <p>Try another search term or change your filter.</p>
              </div>
            )}
          </section>

        </main>
      </div>
    </div>
  );
}

export default Jobs;
