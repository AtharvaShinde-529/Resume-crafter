// src/app/builder/new/page.tsx
"use client";
import { useState } from "react";

export default function BuilderPage() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    personal: { fullName: "", email: "", phone: "", location: "", summary: "" },
    experience: [] as any[],
    education: [] as any[],
    skills: [] as string[],
  });

  const steps = ["Personal", "Experience", "Education", "Skills", "Template"];

  const updatePersonal = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value }
    }));
  };

  return (
    <div className="flex h-screen">
      {/* Left side: Form */}
      <div className="w-1/2 overflow-y-auto p-6 border-r">
        <div className="mb-6 flex gap-2 flex-wrap">
          {steps.map((s, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={`px-3 py-1 rounded-full text-sm ${
                step === i ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Step 0: Personal Info */}
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Personal Information</h2>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-2 border rounded"
              value={formData.personal.fullName}
              onChange={(e) => updatePersonal("fullName", e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-2 border rounded"
              value={formData.personal.email}
              onChange={(e) => updatePersonal("email", e.target.value)}
            />
            <input
              type="tel"
              placeholder="Phone"
              className="w-full p-2 border rounded"
              value={formData.personal.phone}
              onChange={(e) => updatePersonal("phone", e.target.value)}
            />
            <input
              type="text"
              placeholder="Location (City, Country)"
              className="w-full p-2 border rounded"
              value={formData.personal.location}
              onChange={(e) => updatePersonal("location", e.target.value)}
            />
            <textarea
              placeholder="Professional summary (2-3 sentences)"
              className="w-full p-2 border rounded"
              rows={4}
              value={formData.personal.summary}
              onChange={(e) => updatePersonal("summary", e.target.value)}
            />
          </div>
        )}

        {step === 1 && <div className="text-gray-500">Experience form – coming soon</div>}
        {step === 2 && <div className="text-gray-500">Education form – coming soon</div>}
        {step === 3 && <div className="text-gray-500">Skills form – coming soon</div>}
        {step === 4 && <div className="text-gray-500">Template picker – coming soon</div>}

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => setStep(s => s-1)}
            disabled={step === 0}
            className="px-4 py-2 border rounded disabled:opacity-50"
          >
            Back
          </button>
          <button
            onClick={() => setStep(s => s+1)}
            disabled={step === steps.length-1}
            className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {/* Right side: Live Preview */}
      <div className="w-1/2 bg-gray-100 p-6 overflow-y-auto">
        <div className="bg-white shadow-lg rounded-lg p-6 max-w-md mx-auto">
          <h1 className="text-2xl font-bold">{formData.personal.fullName || "Your Name"}</h1>
          <p className="text-gray-600 text-sm">
            {formData.personal.email || "email@example.com"} • {formData.personal.phone || "phone"}
          </p>
          <p className="text-gray-500 text-sm">{formData.personal.location || "Location"}</p>
          <hr className="my-4" />
          <p className="text-gray-500 text-sm italic">{formData.personal.summary || "Your professional summary will appear here..."}</p>
        </div>
      </div>
    </div>
  );
}