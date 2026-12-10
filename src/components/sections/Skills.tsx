import { ResumeData } from '@/utils/loadResumeData';

interface SkillsProps {
  resumeData: ResumeData;
}

export function Skills({ resumeData }: SkillsProps) {
  const skills = resumeData?.skills;

  if (!skills || skills.length === 0) return null;

  return (
    <section className="skills">
      <h2>Skills</h2>
      <ul>
        {skills.map((skill, i) => (
          <li key={i} className="skill-item">
            {skill.name && <span className="skill-name">{skill.name}: </span>}
            {skill.keywords?.join(', ')}
          </li>
        ))}
      </ul>
    </section>
  );
}
