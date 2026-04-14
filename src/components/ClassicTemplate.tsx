import { ResumeData } from "@/types/resume";

export function ClassicTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="max-w-[800px] mx-auto p-12 bg-white text-slate-900 shadow-lg min-h-[1123px] font-serif">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-light text-slate-800 uppercase tracking-[0.2em] mb-2">{data.personal.fullName || "YOUR NAME"}</h1>
        <p className="text-slate-500 uppercase tracking-widest text-sm mb-4">{data.personal.role || "The role you are applying for?"}</p>
        <div className="flex justify-center items-center gap-3 text-xs text-slate-600">
          <span>{data.personal.email}</span><span className="text-slate-300">•</span>
          <span>{data.personal.linkedin}</span><span className="text-slate-300">•</span>
          <span>{data.personal.location}</span>
        </div>
      </header>

      <div className="space-y-10">
        <section><h2 className="text-sm font-bold text-center uppercase tracking-[0.3em] border-b border-slate-900 pb-1 mb-4">Summary</h2><p className="text-sm text-slate-700 text-center italic leading-relaxed px-10">{data.personal.summary}</p></section>

        <section><h2 className="text-sm font-bold text-center uppercase tracking-[0.3em] border-b border-slate-900 pb-1 mb-6">Experience</h2>
          <div className="space-y-8">{data.experience.map(exp => (<article key={exp.id}><div className="flex justify-between items-baseline mb-1"><h3 className="font-bold text-base">{exp.company}</h3><span className="text-xs text-slate-500 italic">{exp.location}</span></div><div className="flex justify-between items-baseline mb-2"><p className="text-sm italic text-slate-700">{exp.title}</p><span className="text-xs text-slate-500">{exp.period}</span></div><ul className="list-disc ml-5 text-sm text-slate-600 space-y-1"><li>{exp.description}</li></ul></article>))}</div></section>

        <section><h2 className="text-sm font-bold text-center uppercase tracking-[0.3em] border-b border-slate-900 pb-1 mb-4">Skills</h2><p className="text-sm text-slate-700 text-center">{data.skills.join(" • ")}</p></section>

        <section><h2 className="text-sm font-bold text-center uppercase tracking-[0.3em] border-b border-slate-900 pb-1 mb-4">Training / Courses</h2><div className="space-y-2">{data.training.map(t => (<p key={t.id} className="text-sm text-center text-slate-700"><span className="font-bold">{t.title}</span> — {t.institution}</p>))}</div></section>

        <section><h2 className="text-sm font-bold text-center uppercase tracking-[0.3em] border-b border-slate-900 pb-1 mb-4">Education</h2>{data.education.map(edu => (<article key={edu.id}><div className="flex justify-between items-baseline"><h3 className="font-bold text-sm">{edu.school}</h3><span className="text-xs text-slate-500">{edu.location}</span></div><div className="flex justify-between items-baseline"><p className="text-sm text-slate-700">{edu.degree}</p><span className="text-xs text-slate-500 italic">{edu.period}</span></div></article>))}</section>

        <section><h2 className="text-sm font-bold text-center uppercase tracking-[0.3em] border-b border-slate-900 pb-1 mb-6">Key Achievements</h2><div className="grid grid-cols-3 gap-6">{data.achievements.map(ach => (<div key={ach.id} className="text-center"><p className="text-xs font-bold uppercase mb-1">{ach.title}</p><p className="text-[10px] text-slate-500 leading-tight">{ach.description}</p></div>))}</div></section>

        <section><h2 className="text-sm font-bold text-center uppercase tracking-[0.3em] border-b border-slate-900 pb-1 mb-4">Languages</h2><div className="flex justify-center gap-12">{data.languages.map(lang => (<div key={lang.id} className="flex items-center gap-4 text-xs"><div className="text-right"><p className="font-bold">{lang.name}</p><p className="text-slate-400">{lang.level}</p></div><div className="flex gap-1">{[...Array(5)].map((_, i) => (<div key={i} className={`h-2 w-2 rounded-full ${i+1 <= lang.rating ? 'bg-slate-900' : 'bg-slate-200'}`} />))}</div></div>))}</div></section>
      </div>
    </div>
  );
}