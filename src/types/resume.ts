export interface ResumeData {
  userType: "student" | "professional" | "experienced" | null;
  template: "modern" | "classic" | "blue" | null;
 // src/types/resume.ts
 // ... other fields
  personal: {
    fullName: string;
    role: string;
    email: string;
    linkedin: string;
    phone: string;
    location: string;
    zip?: string;      // <-- add this line
    summary: string;
  };
  // ...
}
  experience: Array<{
    id: string;
    title: string;
    company: string;
    location: string;
    period: string;
    description: string;
  }>;
  education: Array<{
    id: string;
    degree: string;
    school: string;
    location: string;
    period: string;
  }>;
  projects: Array<{
    id: string;
    name: string;
    techStack: string;
    description: string;
  }>;
  skills: string[];
  achievements: Array<{
    id: string;
    title: string;
    description: string;
  }>;
  languages: Array<{
    id: string;
    name: string;
    level: string;
    rating: number;
  }>;
  training: Array<{
    id: string;
    title: string;
    institution: string;
  }>;
  interests: string[];
}