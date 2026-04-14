import { ResumeData } from '@/types/resume';

export function ProfessionalTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="max-w-4xl mx-auto p-8 font-serif text-gray-800 bg-white">
      <div className="text-center border-b-2 border-gray-300 pb-4 mb-6">
        <h1 className="text-3xl font-bold">{data.personal.fullName || "Your Name"}</h1>
        <div className="flex justify-center gap-4 text-sm text-gray-600 mt-2 flex-wrap">
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>• {data.personal.phone}</span>}
          {data.personal.location && <span>• {data.personal.location}</span>}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-1">
          {data.skills.length > 0 && (
            <div className="mb-6">
              <h2 className="text-md font-semibold uppercase tracking-wide text-gray-500 mb-2">Core Competencies</h2>
              <ul className="list-disc pl-4 text-sm space-y-1">
                {data.skills.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          )}
          {data.achievements.length > 0 && (
            <div>
              <h2 className="text-md font-semibold uppercase tracking-wide text-gray-500 mb-2">Honors & Awards</h2>
              <ul className="list-disc pl-4 text-sm space-y-1">
                {data.achievements.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </div>
          )}
        </div>

        <div className="col-span-2">
          {data.personal.summary && (
            <div className="mb-6">
              <h2 className="text-md font-semibold uppercase tracking-wide text-gray-500 mb-2">Professional Summary</h2>
              <p className="text-sm leading-relaxed">{data.personal.summary}</p>
            </div>
          )}
          {data.experience.some(e => e.company) && (
            <div className="mb-6">
              <h2 className="text-md font-semibold uppercase tracking-wide text-gray-500 mb-3">Work History</h2>
              {data.experience.map(exp => (
                <div key={exp.id} className="mb-4">
                  <div className="flex justify-between flex-wrap">
                    <span className="font-semibold">{exp.title}</span>
                    <span className="text-xs text-gray-500">{exp.startDate} – {exp.endDate || "Present"}</span>
                  </div>
                  <div className="text-sm text-gray-600 italic">{exp.company}</div>
                  <p className="text-sm text-gray-700 mt-1">{exp.description}</p>
                </div>
              ))}
            </div>
          )}
          {data.education.some(e => e.institution) && (
            <div className="mb-6">
              <h2 className="text-md font-semibold uppercase tracking-wide text-gray-500 mb-3">Education</h2>
              {data.education.map(edu => (
                <div key={edu.id} className="mb-2">
                  <div className="flex justify-between flex-wrap">
                    <span className="font-medium">{edu.degree}</span>
                    <span className="text-xs text-gray-500">{edu.startYear} – {edu.endYear}</span>
                  </div>
                  <div className="text-sm text-gray-600">{edu.institution}</div>
                </div>
              ))}
            </div>
          )}
          {data.projects.some(p => p.name) && (
            <div>
              <h2 className="text-md font-semibold uppercase tracking-wide text-gray-500 mb-3">Key Projects</h2>
              {data.projects.map(proj => (
                <div key={proj.id} className="mb-3">
                  <div className="flex justify-between flex-wrap">
                    <span className="font-medium">{proj.name}</span>
                    {proj.techStack && <span className="text-xs text-gray-500">{proj.techStack}</span>}
                  </div>
                  <p className="text-sm text-gray-700">{proj.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}