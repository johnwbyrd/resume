import { ResumeData } from '@/utils/loadResumeData';

interface SummaryProps {
  resumeData: ResumeData;
}

export function Summary({ resumeData }: SummaryProps) {
  const summary = resumeData?.basics?.summary;

  if (!summary) return null;

  return (
    <section className="summary">
      <h2>Summary</h2>
      <p className="summary-text">{summary}</p>
    </section>
  );
}
