export type ProjectCategory = 'systems' | 'commerce' | 'product';

export type FilterValue = 'all' | ProjectCategory;

export type ViewMode = 'gallery' | 'index';

export type UtilityDrawerType = 'profile' | 'contact' | null;

export interface ProjectLink {
  label: string;
  url: string;
  external?: boolean;
}

export interface MonographProject {
  id: string;
  index: string;
  title: string;
  year: string;
  category: ProjectCategory;
  categoryLabel: string;
  role: string;
  context: string;
  status: string;
  summary: string;
  stack: string;
  techPoints: string[];
  links: ProjectLink[];
}

export interface ProfileExperience {
  organization: string;
  location: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface ProfileEducation {
  institution: string;
  location: string;
  degree: string;
  period: string;
}

export interface ProfileCertification {
  title: string;
  issuer: string;
  year: string;
  detail: string;
}

export interface ProfileData {
  fullName: string;
  handle: string;
  headline: string;
  location: string;
  timezone: string;
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioDomain: string;
  introTitle: string;
  approach: string;
  domains: { label: string; detail: string }[];
  experiences: ProfileExperience[];
  education: ProfileEducation[];
  certifications: ProfileCertification[];
  languages: string[];
}
