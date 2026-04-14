import { ResumeData } from '@/types/resume';

export function MinimalTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="max-w-4xl mx-auto p-8 font-sans text-gray-800 bg-white">
      <div className="border-b-2 border-gray-300 pb-4 mb-6">
        <h1 className="text-4xl font-light tracking-tight">{data.personal.fullName || "Your Name"}</h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
          {data.personal.email && <span>📧 {data.personal.email}</span>}
          {data.personal.phone && <span>📞 {data.personal.phone}</span>}
          {data.personal.location && <span>📍 {data.personal.location}</span>}
        </div>
      </div>

      {data.personal.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold uppercase tracking-wide text-gray-500 mb-2">Profile</h2>
          <p className="text-gray-700 leading-relaxed">{data.personal.summary}</p>
        </div>
      )}

      {data.experience.some(e => e.company || e.title) && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold uppercase tracking-wide text-gray-500 mb-3">Experience</h2>
          {data.experience.map(exp => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline flex-wrap">
                <h3 className="text-md font-semibold">{exp.title || "Position"}</h3>
                <span className="text-sm text-gray-500">{exp.startDate} – {exp.endDate || "Present"}</span>
              </div>
              <p className="text-gray-600 italic">{exp.company}</p>
              <p className="text-gray-700 mt-1 text-sm">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {data.education.some(e => e.institution) && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold uppercase tracking-wide text-gray-500 mb-3">Education</h2>
          {data.education.map(edu => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between flex-wrap">
                <span className="font-medium">{edu.degree}</span>
                <span className="text-sm text-gray-500">{edu.startYear} – {edu.endYear}</span>
              </div>
              <p className="text-gray-600">{edu.institution}</p>
            </div>
          ))}
        </div>
      )}

      {data.projects.some(p => p.name) && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold uppercase tracking-wide text-gray-500 mb-3">Projects</h2>
          {data.projects.map(proj => (
            <div key={proj.id} className="mb-3">
              <div className="flex justify-between flex-wrap">
                <h3 className="font-medium">{proj.name}</h3>
                {proj.techStack && <span className="text-xs text-gray-500">{proj.techStack}</span>}
              </div>
              <p className="text-gray-700 text-sm">{proj.description}</p>
            </div>
          ))}
        </div>
      )}

      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold uppercase tracking-wide text-gray-500 mb-2">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, i) => (
              <span key={i} className="bg-gray-100 px-3 py-1 rounded-full text-sm">{skill}</span>
            ))}
          </div>
        </div>
      )}

      {data.achievements.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold uppercase tracking-wide text-gray-500 mb-2">Achievements</h2>
          <ul className="list-disc pl-5 space-y-1">
            {data.achievements.map((ach, i) => (
              <li key={i} className="text-gray-700 text-sm">{ach}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}