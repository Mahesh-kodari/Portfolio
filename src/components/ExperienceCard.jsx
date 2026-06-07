export function ExperienceCard({ title, role, points }) {
  return (
    <div className="internship-card">
      <h3>{title}</h3>
      <p className="role">{role}</p>
      <div className="experience-points">
        {points.map(point => (
          <p key={point}>✓ {point}</p>
        ))}
      </div>
    </div>
  );
}
