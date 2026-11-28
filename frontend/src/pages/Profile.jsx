
import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Student Name",
    email: "student@example.com",
    phone: "+91 98765 43210",
    location: "Tamil Nadu, India",
    college: "Sri Eshwar College of Engineering",
    degree: "B.E. Electrical and Electronics Engineering",
    graduation: "2027",
    about:
      "Motivated engineering student interested in software development, problem-solving and emerging technologies. Passionate about learning new skills and building practical projects.",
  });

  const skills = [
    "Java",
    "C Programming",
    "Python",
    "React",
    "Spring Boot",
    "MySQL",
    "HTML & CSS",
    "Problem Solving",
  ];

  const projects = [
    {
      name: "CareerQuest",
      technology: "React, Java, Spring Boot, MySQL",
      description:
        "A smart career guidance and job opportunity management platform for students.",
    },
    {
      name: "Automated Municipal Stormwater Grid",
      technology: "Java, Spring Boot, MySQL",
      description:
        "A smart monitoring platform designed to manage stormwater pumping stations and support urban flood prevention.",
    },
  ];

  const updateProfile = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar />

        <main className="dashboard-content profile-page">

          <section className="profile-page-header">
            <div>
              <span className="page-label">STUDENT ACCOUNT</span>
              <h1>My Profile</h1>
              <p>
                Manage your personal information, academic background,
                skills and professional achievements.
              </p>
            </div>
            <div className="profile-header-icon">👤</div>
          </section>

          <section className="profile-overview-card">

            <div className="profile-avatar">S</div>

            <div className="profile-overview-details">
              <h2>{profile.name}</h2>
              <p>{profile.degree}</p>
              <span>🎓 {profile.college}</span>
              <span>📍 {profile.location}</span>
            </div>

            <button
              className="edit-profile-button"
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? "✓ Done Editing" : "✎ Edit Profile"}
            </button>

          </section>

          {isEditing && (
            <section className="profile-section edit-profile-section">
              <div className="profile-section-heading">
                <div>
                  <h2>Edit Personal Information</h2>
                  <p>Update your profile details below.</p>
                </div>
              </div>

              <div className="profile-edit-grid">
                <label>
                  Full Name
                  <input
                    value={profile.name}
                    onChange={(e) => updateProfile("name", e.target.value)}
                  />
                </label>

                <label>
                  Email Address
                  <input
                    value={profile.email}
                    onChange={(e) => updateProfile("email", e.target.value)}
                  />
                </label>

                <label>
                  Phone Number
                  <input
                    value={profile.phone}
                    onChange={(e) => updateProfile("phone", e.target.value)}
                  />
                </label>

                <label>
                  Location
                  <input
                    value={profile.location}
                    onChange={(e) => updateProfile("location", e.target.value)}
                  />
                </label>

                <label>
                  College
                  <input
                    value={profile.college}
                    onChange={(e) => updateProfile("college", e.target.value)}
                  />
                </label>

                <label>
                  Degree
                  <input
                    value={profile.degree}
                    onChange={(e) => updateProfile("degree", e.target.value)}
                  />
                </label>

                <label>
                  Graduation Year
                  <input
                    value={profile.graduation}
                    onChange={(e) => updateProfile("graduation", e.target.value)}
                  />
                </label>

                <label className="profile-about-field">
                  About Me
                  <textarea
                    rows="4"
                    value={profile.about}
                    onChange={(e) => updateProfile("about", e.target.value)}
                  />
                </label>
              </div>
            </section>
          )}

          <section className="profile-main-grid">

            <div className="profile-section personal-details-section">
              <div className="profile-section-heading">
                <div>
                  <h2>Personal Information</h2>
                  <p>Your basic contact details.</p>
                </div>
                <span>👤</span>
              </div>

              <div className="profile-detail-list">
                <div>
                  <span>Email Address</span>
                  <strong>{profile.email}</strong>
                </div>
                <div>
                  <span>Phone Number</span>
                  <strong>{profile.phone}</strong>
                </div>
                <div>
                  <span>Location</span>
                  <strong>{profile.location}</strong>
                </div>
                <div>
                  <span>Graduation Year</span>
                  <strong>{profile.graduation}</strong>
                </div>
              </div>
            </div>

            <div className="profile-section profile-strength-section">
              <div className="profile-section-heading">
                <div>
                  <h2>Profile Strength</h2>
                  <p>Build a stronger professional profile.</p>
                </div>
              </div>

              <div className="profile-strength-circle">
                <span>85%</span>
              </div>

              <h3>Great Progress!</h3>
              <p>
                Complete your resume and add certifications to
                improve your profile.
              </p>

              <div className="profile-strength-bar">
                <div style={{ width: "85%" }}></div>
              </div>
            </div>

          </section>

          <section className="profile-section">
            <div className="profile-section-heading">
              <div>
                <h2>About Me</h2>
                <p>Professional introduction</p>
              </div>
              <span>✍️</span>
            </div>

            <p className="profile-about-text">{profile.about}</p>
          </section>

          <section className="profile-section">
            <div className="profile-section-heading">
              <div>
                <h2>Education</h2>
                <p>Your academic qualifications.</p>
              </div>
              <span>🎓</span>
            </div>

            <div className="education-card">
              <div className="education-icon">🎓</div>
              <div>
                <h3>{profile.degree}</h3>
                <p>{profile.college}</p>
                <span>Expected Graduation: {profile.graduation}</span>
              </div>
            </div>
          </section>

          <section className="profile-section">
            <div className="profile-section-heading">
              <div>
                <h2>Technical Skills</h2>
                <p>Technologies and abilities you are developing.</p>
              </div>
              <span>💻</span>
            </div>

            <div className="profile-skills">
              {skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </section>

          <section className="profile-section">
            <div className="profile-section-heading">
              <div>
                <h2>Projects & Experience</h2>
                <p>Showcase your practical work.</p>
              </div>
              <span>🚀</span>
            </div>

            <div className="profile-projects">
              {projects.map((project) => (
                <article className="profile-project-card" key={project.name}>
                  <div className="project-icon">📁</div>
                  <div>
                    <h3>{project.name}</h3>
                    <span>{project.technology}</span>
                    <p>{project.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="profile-section resume-section">
            <div className="profile-section-heading">
              <div>
                <h2>Resume</h2>
                <p>Keep your latest resume ready for applications.</p>
              </div>
              <span>📄</span>
            </div>

            <div className="resume-placeholder">
              <span>📑</span>
              <div>
                <h3>Upload Your Resume</h3>
                <p>PDF format recommended. Resume upload will be enabled soon.</p>
              </div>
              <button
                type="button"
                onClick={() => alert("Resume upload will be connected soon!")}
              >
                Upload Resume
              </button>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}

export default Profile;
