"use client";
import { useState, useMemo } from "react";
import { v4 as uuidv4 } from "uuid";
import { ModernTemplate } from "@/components/ModernTemplate";
import { ClassicTemplate } from "@/components/ClassicTemplate";
import { BlueProfessionalTemplate } from "@/components/BlueProfessionalTemplate";
import StepProgress from "@/components/StepProgress";
import TemplateCard from "@/components/TemplateCard";
import FormSidebar from "@/components/FormSidebar";
import { ResumeData } from "@/types/resume";

// Initial data – expanded for all three templates
const initialResumeData: ResumeData = {
  // ...
  personal: {
    fullName: "",
    role: "",
    email: "",
    linkedin: "",
    phone: "",
    location: "",
    zip: "",           // <-- add this
    summary: "",
  },
  
  experience: [{ id: uuidv4(), title: "", company: "", location: "", period: "", description: "" }],
  education: [{ id: uuidv4(), degree: "", school: "", location: "", period: "" }],
  projects: [{ id: uuidv4(), name: "", techStack: "", description: "" }],
  skills: [],
  achievements: [{ id: uuidv4(), title: "", description: "" }],
  languages: [{ id: uuidv4(), name: "", level: "", rating: 3 }],
  training: [{ id: uuidv4(), title: "", institution: "" }],
  interests: [],
};

// Helper: calculate completeness percentage
function calculateCompleteness(data: ResumeData): number {
  if (!data || !data.personal) return 0;
  let filled = 0;
  let total = 7;
  if (data.personal.fullName && data.personal.email && data.personal.role) filled++;
  if (data.experience.some(e => e.company && e.title)) filled++;
  if (data.education.some(e => e.school)) filled++;
  if (data.skills.length > 0) filled++;
  if (data.achievements.some(a => a.title)) filled++;
  if (data.languages.length > 0 && data.languages[0].name) filled++;
  if (data.training.length > 0 && data.training[0].title) filled++;
  return Math.round((filled / total) * 100);
}

// Helper functions for add/remove
const addItem = (setter: Function, newItem: any) => {
  setter((prev: any[]) => [...prev, { ...newItem, id: uuidv4() }]);
};
const removeItem = (setter: Function, id: string) => {
  setter((prev: any[]) => prev.filter((item) => item.id !== id));
};

export default function Home() {
  const [step, setStep] = useState(0);
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const completeness = useMemo(() => calculateCompleteness(resumeData), [resumeData]);

  // Update functions (unchanged)
  const updatePersonal = (field: string, value: string) => {
    setResumeData((prev) => ({ ...prev, personal: { ...prev.personal, [field]: value } }));
  };
  const updateExperience = (id: string, field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)),
    }));
  };
  const updateEducation = (id: string, field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)),
    }));
  };
  const updateProject = (id: string, field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.map((proj) => (proj.id === id ? { ...proj, [field]: value } : proj)),
    }));
  };
  const updateSkills = (skillsString: string) => {
    const skillsArray = skillsString.split(",").map((s) => s.trim());
    setResumeData((prev) => ({ ...prev, skills: skillsArray }));
  };
  const updateAchievement = (id: string, field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      achievements: prev.achievements.map((ach) => (ach.id === id ? { ...ach, [field]: value } : ach)),
    }));
  };
  const updateLanguage = (id: string, field: string, value: any) => {
    setResumeData((prev) => ({
      ...prev,
      languages: prev.languages.map((lang) => (lang.id === id ? { ...lang, [field]: value } : lang)),
    }));
  };
  const updateTraining = (id: string, field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      training: prev.training.map((train) => (train.id === id ? { ...train, [field]: value } : train)),
    }));
  };
  const updateInterests = (interestsString: string) => {
    const interestsArray = interestsString.split(",").map((s) => s.trim());
    setResumeData((prev) => ({ ...prev, interests: interestsArray }));
  };

  // PDF download (fixed with dynamic import)
  const downloadPDF = async () => {
    const element = document.getElementById("resume-preview");
    if (!element) return;
    const html2pdf = (await import("html2pdf.js")).default;
    const opt = {
      margin: 0.5,
      filename: `${resumeData.personal.fullName || "resume"}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };
    html2pdf().set(opt).from(element).save();
  };

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  // Step 0: Landing with jersey theme
if (step === 0) {
  return (
    <div className="min-h-screen bg-jersey text-white">
      <nav className="bg-navy/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gold/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold text-gold">ResumeCraft</div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-light hover:text-gold transition">Features</a>
              <a href="#templates" className="text-light hover:text-gold transition">Templates</a>
              <a href="#pricing" className="text-light hover:text-gold transition">Pricing</a>
            </div>
            <button onClick={nextStep} className="bg-accent hover:bg-primary px-4 py-2 rounded-lg transition shadow-md">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-gold to-accent bg-clip-text text-transparent">
          ResumeCraft
        </h1>
        <p className="text-xl text-light mb-6 max-w-2xl">
          Build a professional resume that stands out. Choose from modern templates, add your details, and download PDF – all for free.
        </p>
        <div className="flex gap-4">
          <button onClick={nextStep} className="bg-accent hover:bg-primary px-6 py-3 rounded-lg text-lg transition shadow-lg">
            Start Building →
          </button>
          <button className="border border-gold text-gold px-6 py-3 rounded-lg text-lg hover:bg-gold/10 transition">
            View Templates
          </button>
        </div>
        <p className="text-sm text-light/70 mt-8">No credit card required • Free tier available</p>
      </div>
    </div>
  );
}

  // Step 1: User Type – dark background
if (step === 1) {
  return (
    <div className="min-h-screen p-8 max-w-2xl mx-auto bg-jersey text-white">
      <StepProgress step={step} totalSteps={5} completeness={completeness} />
      <h2 className="text-2xl font-bold mb-6 text-gold">Select your category</h2>
      <div className="grid gap-4">
        {["student", "professional", "experienced"].map((type) => (
          <button
            key={type}
            onClick={() => {
              setResumeData((prev) => ({ ...prev, userType: type as any }));
              nextStep();
            }}
            className="p-4 border border-gold/50 rounded-lg text-left hover:bg-gold/10 hover:border-gold transition capitalize text-white bg-navy/50"
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  );
}

  // Step 2: Template selection
if (step === 2) {
  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto bg-jersey text-white">
      <StepProgress step={step} totalSteps={5} completeness={completeness} />
      <h2 className="text-2xl font-bold mb-6 text-gold">Choose a template</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {["modern", "classic", "blue"].map((tpl) => (
          <TemplateCard
            key={tpl}
            name={tpl}
            isSelected={resumeData.template === tpl}
            onClick={() => {
              setResumeData((prev) => ({ ...prev, template: tpl as any }));
              nextStep();
            }}
            previewImage={`/templates/${tpl}.png`}
          />
        ))}
      </div>
    </div>
  );
}

  // Step 3: Form – dark background, gold accents, red buttons
  if (step === 3) {
    return (
      <div className="min-h-screen p-8 max-w-6xl mx-auto bg-darkblue text-white">
        <StepProgress step={step} totalSteps={5} completeness={completeness} />
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-6 text-gold">Fill your details</h2>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); nextStep(); }}>
              
              {/* Personal Info – white background for readability */}
<section className="border border-gold/30 p-4 rounded-lg bg-navy/50 shadow-md">
  <h3 className="font-bold text-lg mb-3 text-gold">Personal Information</h3>
  
  {/* First Name & Surname (two columns) */}
  <div className="grid md:grid-cols-2 gap-3 mb-3">
    <input
      className="p-2 border border-gold/30 rounded bg-white/10 text-white placeholder:text-light/70"
      placeholder="First Name"
      value={resumeData.personal.fullName.split(' ')[0] || ''}
      onChange={(e) => {
        const surname = resumeData.personal.fullName.split(' ').slice(1).join(' ') || '';
        updatePersonal('fullName', e.target.value + (surname ? ' ' + surname : ''));
      }}
    />
    <input
      className="p-2 border border-gold/30 rounded bg-white/10 text-white placeholder:text-light/70"
      placeholder="Surname"
      value={resumeData.personal.fullName.split(' ').slice(1).join(' ') || ''}
      onChange={(e) => {
        const firstName = resumeData.personal.fullName.split(' ')[0] || '';
        updatePersonal('fullName', firstName + (e.target.value ? ' ' + e.target.value : ''));
      }}
    />
  </div>

  {/* City, Country, Pin Code (three columns) */}
  <div className="grid md:grid-cols-3 gap-3 mb-3">
    <input
      className="p-2 border border-gold/30 rounded bg-white/10 text-white placeholder:text-light/70"
      placeholder="City"
      value={resumeData.personal.location.split(',')[0] || ''}
      onChange={(e) => {
        const rest = resumeData.personal.location.split(',').slice(1).join(',');
        updatePersonal('location', e.target.value + (rest ? ',' + rest : ''));
      }}
    />
    <input
      className="p-2 border border-gold/30 rounded bg-white/10 text-white placeholder:text-light/70"
      placeholder="Country"
      value={resumeData.personal.location.split(',')[1] || ''}
      onChange={(e) => {
        const city = resumeData.personal.location.split(',')[0] || '';
        const zip = resumeData.personal.zip || '';
        updatePersonal('location', city + (e.target.value ? ',' + e.target.value : '') + (zip ? ',' + zip : ''));
      }}
    />
    <input
      className="p-2 border border-gold/30 rounded bg-white/10 text-white placeholder:text-light/70"
      placeholder="Pin Code"
      value={resumeData.personal.zip || ''}
      onChange={(e) => updatePersonal('zip', e.target.value)}
    />
  </div>

  {/* Upload photo (placeholder) */}
  <div className="mb-3">
    <label className="block text-sm text-gold mb-1">Upload photo</label>
    <div className="border border-dashed border-gold/50 rounded p-3 text-center text-light/70 text-sm cursor-pointer hover:bg-gold/10">
      + Click to upload (coming soon)
    </div>
  </div>

  {/* Phone & Email (two columns) */}
  <div className="grid md:grid-cols-2 gap-3 mb-3">
    <input
      className="p-2 border border-gold/30 rounded bg-white/10 text-white placeholder:text-light/70"
      placeholder="Phone"
      value={resumeData.personal.phone}
      onChange={(e) => updatePersonal('phone', e.target.value)}
    />
    <input
      className="p-2 border border-gold/30 rounded bg-white/10 text-white placeholder:text-light/70"
      placeholder="Email *"
      value={resumeData.personal.email}
      onChange={(e) => updatePersonal('email', e.target.value)}
    />
  </div>

  {/* Summary (full width) */}
  <textarea
    className="w-full p-2 border border-gold/30 rounded mt-2 bg-white/10 text-white placeholder:text-light/70"
    placeholder="Professional summary (2-3 sentences)"
    rows={3}
    value={resumeData.personal.summary}
    onChange={(e) => updatePersonal('summary', e.target.value)}
  />
</section>

              {/* Experience – similar styling */}
              <section className="border border-gold/30 p-4 rounded-lg bg-navy/50">
                <div className="flex justify-between items-center mb-2"><h3 className="font-bold text-gold">Experience</h3><button type="button" onClick={() => addItem(setResumeData, { id: uuidv4(), title: "", company: "", location: "", period: "", description: "" })} className="text-accent hover:text-gold text-sm transition">+ Add</button></div>
                {resumeData.experience.map((exp) => (
                  <div key={exp.id} className="mb-4 p-2 border border-gold/20 rounded">
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Job Title" value={exp.title} onChange={(e) => updateExperience(exp.id, "title", e.target.value)} />
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Company" value={exp.company} onChange={(e) => updateExperience(exp.id, "company", e.target.value)} />
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Location" value={exp.location} onChange={(e) => updateExperience(exp.id, "location", e.target.value)} />
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Period (e.g., Jan 2020 – Present)" value={exp.period} onChange={(e) => updateExperience(exp.id, "period", e.target.value)} />
                    <textarea className="w-full p-1 border border-gold/30 rounded bg-white/10 text-white placeholder:text-light/70" placeholder="Key responsibilities & achievements" rows={2} value={exp.description} onChange={(e) => updateExperience(exp.id, "description", e.target.value)} />
                    <button type="button" onClick={() => removeItem((fn: any) => setResumeData((prev: any) => ({ ...prev, experience: fn(prev.experience) })), exp.id)} className="text-red-400 text-xs mt-1 hover:text-red-300">Remove</button>
                  </div>
                ))}
              </section>

              {/* Education – same pattern */}
              <section className="border border-gold/30 p-4 rounded-lg bg-navy/50">
                <div className="flex justify-between items-center mb-2"><h3 className="font-bold text-gold">Education</h3><button type="button" onClick={() => addItem(setResumeData, { id: uuidv4(), degree: "", school: "", location: "", period: "" })} className="text-accent hover:text-gold text-sm transition">+ Add</button></div>
                {resumeData.education.map((edu) => (
                  <div key={edu.id} className="mb-4 p-2 border border-gold/20 rounded">
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Degree" value={edu.degree} onChange={(e) => updateEducation(edu.id, "degree", e.target.value)} />
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="School / Institution" value={edu.school} onChange={(e) => updateEducation(edu.id, "school", e.target.value)} />
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Location" value={edu.location} onChange={(e) => updateEducation(edu.id, "location", e.target.value)} />
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Period" value={edu.period} onChange={(e) => updateEducation(edu.id, "period", e.target.value)} />
                    <button type="button" onClick={() => removeItem((fn: any) => setResumeData((prev: any) => ({ ...prev, education: fn(prev.education) })), edu.id)} className="text-red-400 text-xs mt-1">Remove</button>
                  </div>
                ))}
              </section>

              {/* Projects */}
              <section className="border border-gold/30 p-4 rounded-lg bg-navy/50">
                <div className="flex justify-between items-center mb-2"><h3 className="font-bold text-gold">Projects</h3><button type="button" onClick={() => addItem(setResumeData, { id: uuidv4(), name: "", techStack: "", description: "" })} className="text-accent hover:text-gold text-sm transition">+ Add</button></div>
                {resumeData.projects.map((proj) => (
                  <div key={proj.id} className="mb-4 p-2 border border-gold/20 rounded">
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Project Name" value={proj.name} onChange={(e) => updateProject(proj.id, "name", e.target.value)} />
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Tech Stack (comma separated)" value={proj.techStack} onChange={(e) => updateProject(proj.id, "techStack", e.target.value)} />
                    <textarea className="w-full p-1 border border-gold/30 rounded bg-white/10 text-white placeholder:text-light/70" placeholder="Description" rows={2} value={proj.description} onChange={(e) => updateProject(proj.id, "description", e.target.value)} />
                    <button type="button" onClick={() => removeItem((fn: any) => setResumeData((prev: any) => ({ ...prev, projects: fn(prev.projects) })), proj.id)} className="text-red-400 text-xs mt-1">Remove</button>
                  </div>
                ))}
              </section>

              {/* Skills */}
              <section className="border border-gold/30 p-4 rounded-lg bg-navy/50">
                <h3 className="font-bold mb-2 text-gold">Skills (comma separated)</h3>
                <input className="w-full p-2 border border-gold/30 rounded bg-white/10 text-white placeholder:text-light/70" placeholder="e.g. React, Python, Communication" value={resumeData.skills.join(", ")} onChange={(e) => updateSkills(e.target.value)} />
              </section>

              {/* Achievements (object array) */}
              <section className="border border-gold/30 p-4 rounded-lg bg-navy/50">
                <div className="flex justify-between items-center mb-2"><h3 className="font-bold text-gold">Key Achievements</h3><button type="button" onClick={() => addItem(setResumeData, { id: uuidv4(), title: "", description: "" })} className="text-accent hover:text-gold text-sm transition">+ Add</button></div>
                {resumeData.achievements.map((ach) => (
                  <div key={ach.id} className="mb-4 p-2 border border-gold/20 rounded">
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Achievement title" value={ach.title} onChange={(e) => updateAchievement(ach.id, "title", e.target.value)} />
                    <textarea className="w-full p-1 border border-gold/30 rounded bg-white/10 text-white placeholder:text-light/70" placeholder="Description" rows={2} value={ach.description} onChange={(e) => updateAchievement(ach.id, "description", e.target.value)} />
                    <button type="button" onClick={() => removeItem((fn: any) => setResumeData((prev: any) => ({ ...prev, achievements: fn(prev.achievements) })), ach.id)} className="text-red-400 text-xs mt-1">Remove</button>
                  </div>
                ))}
              </section>

              {/* Languages */}
              <section className="border border-gold/30 p-4 rounded-lg bg-navy/50">
                <div className="flex justify-between items-center mb-2"><h3 className="font-bold text-gold">Languages</h3><button type="button" onClick={() => addItem(setResumeData, { id: uuidv4(), name: "", level: "", rating: 3 })} className="text-accent hover:text-gold text-sm transition">+ Add</button></div>
                {resumeData.languages.map((lang) => (
                  <div key={lang.id} className="mb-4 p-2 border border-gold/20 rounded">
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Language" value={lang.name} onChange={(e) => updateLanguage(lang.id, "name", e.target.value)} />
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Level (e.g., Native, Fluent)" value={lang.level} onChange={(e) => updateLanguage(lang.id, "level", e.target.value)} />
                    <div className="flex items-center gap-2">
                      <span className="text-sm">Rating (1-5):</span>
                      <input type="number" min="1" max="5" className="w-16 p-1 border border-gold/30 rounded bg-white/10 text-white" value={lang.rating} onChange={(e) => updateLanguage(lang.id, "rating", parseInt(e.target.value))} />
                    </div>
                    <button type="button" onClick={() => removeItem((fn: any) => setResumeData((prev: any) => ({ ...prev, languages: fn(prev.languages) })), lang.id)} className="text-red-400 text-xs mt-1">Remove</button>
                  </div>
                ))}
              </section>

              {/* Training / Courses */}
              <section className="border border-gold/30 p-4 rounded-lg bg-navy/50">
                <div className="flex justify-between items-center mb-2"><h3 className="font-bold text-gold">Training / Courses</h3><button type="button" onClick={() => addItem(setResumeData, { id: uuidv4(), title: "", institution: "" })} className="text-accent hover:text-gold text-sm transition">+ Add</button></div>
                {resumeData.training.map((train) => (
                  <div key={train.id} className="mb-4 p-2 border border-gold/20 rounded">
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Course / Training Title" value={train.title} onChange={(e) => updateTraining(train.id, "title", e.target.value)} />
                    <input className="w-full p-1 border border-gold/30 rounded mb-1 bg-white/10 text-white placeholder:text-light/70" placeholder="Institution / Provider" value={train.institution} onChange={(e) => updateTraining(train.id, "institution", e.target.value)} />
                    <button type="button" onClick={() => removeItem((fn: any) => setResumeData((prev: any) => ({ ...prev, training: fn(prev.training) })), train.id)} className="text-red-400 text-xs mt-1">Remove</button>
                  </div>
                ))}
              </section>

              {/* Interests */}
              <section className="border border-gold/30 p-4 rounded-lg bg-navy/50">
                <h3 className="font-bold mb-2 text-gold">Interests (comma separated)</h3>
                <input className="w-full p-2 border border-gold/30 rounded bg-white/10 text-white placeholder:text-light/70" placeholder="e.g. Reading, Chess, Open Source" value={resumeData.interests.join(", ")} onChange={(e) => updateInterests(e.target.value)} />
              </section>

              <div className="flex justify-between">
                <button type="button" onClick={prevStep} className="px-4 py-2 border border-gold text-gold rounded hover:bg-gold/10 transition">Back</button>
                <button type="submit" className="px-4 py-2 bg-accent hover:bg-primary text-white rounded transition">Preview Resume</button>
              </div>
            </form>
          </div>
          <div className="md:w-80">
            <FormSidebar completeness={completeness} />
          </div>
        </div>
      </div>
    );
  }

  // Step 4: Preview – dark background, gold borders, red buttons
  if (step === 4) {
    return (
      <div className="min-h-screen p-8 bg-darkblue">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <div id="resume-preview" className="p-8">
              {resumeData.template === "modern" && <ModernTemplate data={resumeData} />}
              {resumeData.template === "classic" && <ClassicTemplate data={resumeData} />}
              {resumeData.template === "blue" && <BlueProfessionalTemplate data={resumeData} />}
            </div>
            <div className="p-4 flex gap-4 justify-end border-t border-gold/30 bg-navy/80">
              <button onClick={() => setStep(3)} className="px-4 py-2 border border-gold text-gold rounded hover:bg-gold/10 transition">Edit</button>
              <button onClick={downloadPDF} className="px-4 py-2 bg-accent hover:bg-primary text-white rounded transition">Download PDF</button>
              <button onClick={() => setStep(0)} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition">Start Over</button>
            </div>
          </div>
          <div className="mt-6 text-center text-sm">
            <span className="inline-block bg-navy text-gold border border-gold/50 px-3 py-1 rounded-full mx-1">✨ AI‑powered ideas: Improve bullet points</span>
            <span className="inline-block bg-navy text-gold border border-gold/50 px-3 py-1 rounded-full mx-1">📊 ATS score checker</span>
            <span className="inline-block bg-navy text-gold border border-gold/50 px-3 py-1 rounded-full mx-1">📝 Professional summary writer</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}