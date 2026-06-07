export function EducationCard({ badge, institution, degree, marks }) {
  return (
    <div className="edu-card">
      <div className="edu-badge">{badge}</div>
      <h3>{institution}</h3>
      <p className="degree">{degree}</p>
      <p className="cgpa">{marks}</p>
    </div>
  );
}
