import { ResumeData } from "@/types/resume";
import { Mail, MapPin, Briefcase, GraduationCap } from "lucide-react";

export function BlueProfessionalTemplate({ data }: { data: ResumeData }) {
  const primary = "#2563eb";
  const strengths = data.achievements.map(a => a.description);
  const interests = data.interests || [];

  return (
    <div className="max-w-[900px] mx-auto bg-white shadow-lg text-slate-800 p-10 font-sans">
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-blue-800">{data.personal.fullName || "YOUR NAME"}</h1>
        <p className="text-blue-400 font-medium">{data.personal.role || "The role you are applying for?"}</p>
        <div className="flex gap-4 text-sm text-slate-500 mt-2">
          <span className="flex items-center gap-1"><Mail size={14} /> {data.personal.email}</span>
          <span className="flex items-center gap-1">🔗 {data.personal.linkedin || "LinkedIn"}</span>
          <span className="flex items-center gap-1"><MapPin size={14} /> {data.personal.location}</span>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-7 space-y-6">
          <section><h2 className="border-b-2 border-blue-700 font-bold mb-2">SUMMARY</h2><p className="text-sm text-slate-600">{data.personal.summary}</p></section>
          <section><h2 className="border-b-2 border-blue-700 font-bold mb-3">EXPERIENCE</h2>{data.experience.map(exp => (<div key={exp.id} className="mb-4"><div className="flex items-center gap-2 font-bold"><Briefcase size={16} /> {exp.title}</div><p className="text-blue-600 font-medium">{exp.company}</p><p className="text-xs text-slate-400">{exp.period} • {exp.location}</p><p className="text-sm text-slate-600 mt-1">{exp.description}</p></div>))}</section>
          <section><h2 className="border-b-2 border-blue-700 font-bold mb-3">EDUCATION</h2>{data.education.map(edu => (<div key={edu.id} className="mb-3"><div className="flex items-center gap-2 font-bold"><GraduationCap size={16} /> {edu.degree}</div><p className="text-blue-600">{edu.school}</p><p className="text-xs text-slate-400">{edu.period} • {edu.location}</p></div>))}</section>
          <section><h2 className="border-b-2 border-blue-700 font-bold mb-3">LANGUAGES</h2>{data.languages.map(lang => (<div key={lang.id} className="flex justify-between text-sm mb-2"><div><p className="font-medium">{lang.name}</p><p className="text-xs text-slate-400">{lang.level}</p></div><div className="flex gap-1">{[...Array(5)].map((_, i) => (<div key={i} className={`w-3 h-3 rounded-full ${i+1 <= lang.rating ? "bg-blue-500" : "bg-slate-300"}`} />))}</div></div>))}</section>
        </div>
        <div className="col-span-5 space-y-6">
          <section><h2 className="border-b-2 border-blue-700 font-bold mb-3">STRENGTHS</h2>{strengths.map((s, i) => (<div key={i} className="mb-3"><p className="font-medium text-blue-700">Your Strength</p><p className="text-xs text-slate-500">{s}</p></div>))}</section>
          <section><h2 className="border-b-2 border-blue-700 font-bold mb-3">SKILLS</h2><div className="space-y-2">{data.skills.map((skill, i) => (<p key={i} className="text-sm border-b w-fit">{skill}</p>))}</div></section>
          <section><h2 className="border-b-2 border-blue-700 font-bold mb-3">CERTIFICATION</h2>{data.training.map(t => (<div key={t.id} className="mb-2"><p className="text-blue-600 font-medium">{t.title}</p><p className="text-xs text-slate-400">{t.institution}</p></div>))}</section>
          <section><h2 className="border-b-2 border-blue-700 font-bold mb-3">INTERESTS</h2>{interests.map((int, i) => (<p key={i} className="text-sm text-slate-600">✔ {int}</p>))}</section>
        </div>
      </div>
    </div>
  );
}