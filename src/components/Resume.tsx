import { resume as resumeData } from '@/utils/loadResumeData';
import { Basics, Summary, Highlights, Skills, Work, Projects, Academic } from '@/components/sections';

export function Resume() {
  return (
    <div className="resume">
      <Basics resumeData={resumeData} />
      <div className="resume-body">
        <Summary resumeData={resumeData} />
        <Highlights resumeData={resumeData} />
        <Work resumeData={resumeData} />
        <Projects resumeData={resumeData} />
        <Academic resumeData={resumeData} />
        <Skills resumeData={resumeData} />
      </div>
    </div>
  );
}
