export function ProjectCard({ icon, title, description, tech }) {
  return (
    <div className="project-card">
      <div className="project-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="tech-badge">{tech}</span>
    </div>
  );
}
