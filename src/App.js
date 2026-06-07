import "./App.css";
import { personalInfo } from "./data/personalInfo";
import { socialLinks } from "./data/socialLinks";
import { navLinks } from "./data/navigation";
import { skillsData } from "./data/skills";
import { projectsData } from "./data/projects";
import { educationData } from "./data/education";
import { certificationsData } from "./data/certifications";
import { experienceData } from "./data/experience";

import { ProjectCard } from "./components/ProjectCard";
import { EducationCard } from "./components/EducationCard";
import { SkillCategory } from "./components/SkillCategory";
import { CertificationBadge } from "./components/CertificationBadge";
import { ContactLink } from "./components/ContactLink";
import { ExperienceCard } from "./components/ExperienceCard";

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo-text">{personalInfo.name}</div>
          <div className="nav-links">
            {navLinks.map(link => (
              <a key={link.href} href={link.href}>{link.name}</a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="profile-container">
            <img src={personalInfo.profileImage} alt={personalInfo.name} className="profile-pic" />
          </div>
          <h1 className="hero-title">{personalInfo.name}</h1>
          <p className="hero-subtitle">{personalInfo.title}</p>
          <p className="hero-description">{personalInfo.heroDescription}</p>
          <div className="buttons">
            <a href={socialLinks.resume} target="_blank" rel="noreferrer" className="btn btn-primary">
              📄 Open Resume
            </a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
              💻 GitHub
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary">
              🔗 LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2>About Me</h2>
          <div className="about-content">
            {personalInfo.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <h2>Skills & Technologies</h2>
          <div className="skills-grid">
            {skillsData.map(skillGroup => (
              <SkillCategory
                key={skillGroup.category}
                category={skillGroup.category}
                skills={skillGroup.skills}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2>Featured Projects</h2>
          <div className="projects-grid">
            {projectsData.map(project => (
              <ProjectCard
                key={project.title}
                icon={project.icon}
                title={project.title}
                description={project.description}
                tech={project.tech}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="education">
        <div className="container">
          <h2>Education</h2>
          <div className="edu-grid">
            {educationData.map(edu => (
              <EducationCard
                key={edu.institution}
                badge={edu.badge}
                institution={edu.institution}
                degree={edu.degree}
                marks={edu.marks}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="certifications">
        <div className="container">
          <h2>Certifications</h2>
          <div className="cert-grid">
            {certificationsData.map(cert => (
              <CertificationBadge key={cert} name={cert} />
            ))}
          </div>
        </div>
      </section>

      {/* Professional Experience Section */}
      <section className="internship">
        <div className="container">
          <h2>Professional Experience</h2>
          <ExperienceCard
            title={experienceData.title}
            role={experienceData.role}
            points={experienceData.points}
          />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Let's Connect</h2>
          <div className="contact-content">
            <p>I'm always interested in hearing about new opportunities and collaborations.</p>
            <div className="contact-links">
              <ContactLink
                icon="📧"
                text={personalInfo.email}
                href={`mailto:${personalInfo.email}`}
              />
              <ContactLink
                icon="📱"
                text={personalInfo.phone}
                href={`tel:${personalInfo.phone}`}
              />
              <ContactLink
                icon="🔗"
                text="LinkedIn"
                href={socialLinks.linkedin}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {personalInfo.year} {personalInfo.name} | All rights reserved</p>
      </footer>
    </div>
  );
}

export default App;