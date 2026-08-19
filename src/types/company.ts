export interface CompanyInfo {
  id: string;
  name: string;
  industry: string;
  description: string;
  hq?: string;
  employeeCount?: string;
  logoBgColor?: string; // Tailwind color class for logo badge
  typicalProcess: string[];
  behavioralCulture: string;
  interviewPrepCategories: string[];
  commonRoles: string[];
  keySkills: string[];
  focusAreas: string[];
  interviewTips: string[];
  sampleQuestionThemes: string[];
  disclaimer: string;
}

export interface CustomCompanyDetails {
  name: string;
  industry?: string;
  description?: string;
  department?: string;
  location?: string;
  employmentType?: 'Full-time' | 'Contract' | 'Internship' | 'Part-time' | 'Remote';
  jobDescription?: string;
  additionalNotes?: string;
}

export interface TargetRoleConfig {
  jobTitle: string;
  department?: string;
  experienceLevel: 'Student' | 'Internship' | 'Entry Level' | 'Mid Level' | 'Senior' | 'Executive';
  location?: string;
  employmentType?: string;
  jobDescription?: string;
  companyName?: string;
  customCompanyDetails?: CustomCompanyDetails;
}

export interface CompanyPrepBrief {
  companyName: string;
  industry: string;
  targetRole: string;
  department?: string;
  experienceLevel: string;
  interviewType: string;
  difficulty: string;
  estimatedDuration: string;
  keySkills: string[];
  focusAreas: string[];
  hiringProcessHighlights: string[];
  cultureHighlights: string;
  extractedJdSkills?: string[];
  resumeAligned: boolean;
  disclaimer: string;
}

export interface PriorityRecommendation {
  priorityNumber: 1 | 2 | 3 | 4;
  title: string;
  category: string;
  description: string;
  actionText: string;
  practiceType: string;
}

export interface ExtractedJobDescriptionData {
  requiredSkills: string[];
  preferredSkills: string[];
  responsibilities: string[];
  keywords: string[];
  technicalRequirements: string[];
  behavioralRequirements: string[];
}
