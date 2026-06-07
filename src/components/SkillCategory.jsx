export function SkillCategory({ category, skills }) {
  return (
    <div className="skill-category">
      <h3>{category}</h3>
      <div className="skill-tags">
        {skills.map(skill => (
          <span key={skill} className="tag">{skill}</span>
        ))}
      </div>
    </div>
  );
}
