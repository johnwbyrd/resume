import { ResumeData } from '@/utils/loadResumeData';

interface HighlightsProps {
  resumeData: ResumeData;
}

export function Highlights({ resumeData }: HighlightsProps) {
  const highlights = resumeData?.basics?.highlights;

  if (!highlights || highlights.length === 0) return null;

  return (
    <section className="highlights">
      <h2>Highlights</h2>
      <ul>
        {highlights.map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ul>
    </section>
  );
}
