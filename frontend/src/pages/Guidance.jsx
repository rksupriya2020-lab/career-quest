
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Guidance() {
  const careers = [
    {
      title: "Full Stack Developer",
      category: "Software Development",
      match: "95%",
      skills: ["Java", "React", "Spring Boot", "MySQL"],
      description: "Build complete web applications, from user interfaces to backend services.",
      icon: "💻",
    },
    {
      title: "Data Analyst",
      category: "Data & Analytics",
      match: "88%",
      skills: ["Python", "SQL", "Excel", "Power BI"],
      description: "Analyze information and transform data into useful business insights.",
      icon: "📊",
    },
    {
      title: "Cloud Engineer",
      category: "Cloud Computing",
      match: "82%",
      skills: ["AWS", "Linux", "Networking", "Docker"],
      description: "Design, manage and maintain cloud infrastructure and services.",
      icon: "☁️",
    },
  ];

  const roadmap = [
    {
      number: "01",
      title: "Programming Fundamentals",
      description: "Strengthen Java, Python and problem-solving skills.",
      duration: "4 Weeks",
    },
    {
      number: "02",
      title: "Frontend Development",
      description: "Learn HTML, CSS, JavaScript and React.",
      duration: "5 Weeks",
    },
    {
      number: "03",
      title: "Backend Development",
      description: "Understand Spring Boot, REST APIs and MySQL.",
      duration: "6 Weeks",
    },
    {
      number: "04",
      title: "Projects & Interview Preparation",
      description: "Build projects and practice technical interviews.",
      duration: "4 Weeks",
    },
  ];

  return (
    <div className="app-container">
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar />

        <main className="dashboard-content guidance-page">

          <section className="guidance-hero">
            <div>
              <span className="page-label">YOUR FUTURE STARTS HERE</span>
              <h1>Discover Your Career Path</h1>
              <p>
                Understand your strengths, explore career opportunities
                and build the skills needed for your dream profession.
              </p>
              <a href="#career-recommendations" className="guidance-hero-button">
                Explore Career Paths →
              </a>
            </div>
            <div className="guidance-hero-icon">🎯</div>
          </section>

          {/* Overview */}
          <section className="guidance-stats">
            <div className="guidance-stat-card">
              <span>🎓</span>
              <div>
                <h2>12+</h2>
                <p>Career Paths</p>
              </div>
            </div>

            <div className="guidance-stat-card">
              <span>🧠</span>
              <div>
                <h2>8</h2>
                <p>Skills Identified</p>
              </div>
            </div>

            <div className="guidance-stat-card">
              <span>📚</span>
              <div>
                <h2>4</h2>
                <p>Learning Stages</p>
              </div>
            </div>
          </section>

          {/* Career Recommendations */}
          <section id="career-recommendations" className="guidance-section">
            <div className="guidance-section-heading">
              <div>
                <h2>Recommended Career Paths</h2>
                <p>Explore careers based on your interests and skills.</p>
              </div>
            </div>

            <div className="career-recommendation-grid">
              {careers.map((career) => (
                <article className="career-recommendation-card" key={career.title}>
                  <div className="career-card-top">
                    <span className="career-icon">{career.icon}</span>
                    <span className="career-match">{career.match} Match</span>
                  </div>

                  <span className="career-category">{career.category}</span>
                  <h3>{career.title}</h3>
                  <p className="career-description">{career.description}</p>

                  <h4>Required Skills</h4>
                  <div className="career-skill-tags">
                    {career.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>

                  <div className="career-card-footer">
                    <span>Career Recommendation</span>
                    <a href="#learning-roadmap">View Roadmap →</a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Skill Analysis */}
          <section className="guidance-section">
            <div className="guidance-section-heading">
              <div>
                <h2>Skill Gap Analysis</h2>
                <p>Understand your current skill development progress.</p>
              </div>
            </div>

            <div className="skill-analysis-panel">
              {[
                { name: "Java Programming", progress: 85 },
                { name: "Web Development", progress: 70 },
                { name: "Database Management", progress: 65 },
                { name: "Problem Solving", progress: 75 },
              ].map((skill) => (
                <div className="skill-progress-item" key={skill.name}>
                  <div className="skill-progress-heading">
                    <strong>{skill.name}</strong>
                    <span>{skill.progress}%</span>
                  </div>
                  <div className="skill-progress-track">
                    <div
                      className="skill-progress-fill"
                      style={{ width: `${skill.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Learning Roadmap */}
          <section id="learning-roadmap" className="guidance-section">
            <div className="guidance-section-heading">
              <div>
                <h2>Your Learning Roadmap</h2>
                <p>A structured path to become a Full Stack Developer.</p>
              </div>
            </div>

            <div className="learning-roadmap">
              {roadmap.map((step) => (
                <div className="roadmap-item" key={step.number}>
                  <div className="roadmap-number">{step.number}</div>
                  <div className="roadmap-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                  <span className="roadmap-duration">{step.duration}</span>
                </div>
              ))}
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}

export default Guidance;
