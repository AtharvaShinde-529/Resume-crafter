import { ResumeData } from "@/types/resume";
import { Mail, MapPin } from "lucide-react";

export function ModernTemplate({ data }: { data: ResumeData }) {
  const primaryColor = "#3b82f6";

  return (
    <div className="max-w-[800px] mx-auto p-10 bg-white text-slate-800 shadow-lg min-h-[1123px] font-sans">
      <header className="mb-8">
        <h1 className="text-5xl font-bold text-slate-700 uppercase tracking-wide mb-2">
          {data.personal.fullName || "YOUR NAME"}
        </h1>
        <p style={{ color: primaryColor }} className="text-xl font-medium mb-4">
          {data.personal.role || "The role you are applying for?"}
        </p>
        <div className="flex flex-wrap gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1"><Mail size={14} style={{ color: primaryColor }} /> {data.personal.email}</span>
          <span className="flex items-center gap-1">🔗 {data.personal.linkedin || "LinkedIn"}</span>
          <span className="flex items-center gap-1"><MapPin size={14} style={{ color: primaryColor }} /> {data.personal.location}</span>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-7 space-y-8">
          <section>
            <h2 className="text-lg font-bold border-b-2 border-black pb-1 mb-3 uppercase tracking-wider">Summary</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{data.personal.summary}</p>
          </section>
          <section>
            <h2 className="text-lg font-bold border-b-2 border-black pb-1 mb-3 uppercase tracking-wider">Experience</h2>
            <div className="space-y-6">
              {data.experience.map((exp) => (
                <article key={exp.id}>
                  <h3 className="font-bold text-slate-700">{exp.title}</h3>
                  <p style={{ color: primaryColor }} className="font-medium">{exp.company}</p>
                  <div className="flex gap-4 text-xs text-slate-400 mt-1 mb-2 uppercase">
                    <span className="flex items-center gap-1"><MapPin size={10}/> {exp.location}</span>
                    <span>{exp.period}</span>
                  </div>
                  <p className="text-sm text-slate-600 ml-4">{exp.description}</p>
                </article>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-lg font-bold border-b-2 border-black pb-1 mb-3 uppercase tracking-wider">Languages</h2>
            <div className="grid grid-cols-2 gap-4">
              {data.languages.map((lang) => (
                <div key={lang.id} className="flex items-center justify-between text-sm">
                  <div><p className="font-bold text-slate-700">{lang.name}</p><p className="text-xs text-slate-400">{lang.level}</p></div>
                  <div className="flex gap-1">{[...Array(5)].map((_, i) => (<div key={i} className={`h-4 w-1.5 rounded-sm ${i+1 <= lang.rating ? 'bg-blue-500' : 'bg-slate-200'}`} />))}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
        <div className="col-span-5 space-y-8">
          <section>
            <h2 className="text-lg font-bold border-b-2 border-black pb-1 mb-3 uppercase tracking-wider">Key Achievements</h2>
            <ul className="space-y-4">{data.achievements.map((ach, idx) => (<li key={idx}><p className="text-xs text-slate-500 leading-snug">{ach.description}</p></li>))}</ul>
          </section>
          <section>
            <h2 className="text-lg font-bold border-b-2 border-black pb-1 mb-3 uppercase tracking-wider">Skills</h2>
            <div className="flex flex-wrap gap-2">{data.skills.map((skill, idx) => (<span key={idx} className="text-sm text-slate-600">{skill}{idx < data.skills.length-1 ? ',' : ''}</span>))}</div>
          </section>
          <section>
            <h2 className="text-lg font-bold border-b-2 border-black pb-1 mb-3 uppercase tracking-wider">Education</h2>
            {data.education.map((edu) => (<div key={edu.id} className="mb-4"><p className="text-sm font-bold text-slate-700">{edu.degree}</p><p style={{ color: primaryColor }} className="text-sm font-medium">{edu.school}</p><p className="text-xs text-slate-400 uppercase">{edu.period} | {edu.location}</p></div>))}
          </section>
        </div>
      </div>
    </div>
  );
}