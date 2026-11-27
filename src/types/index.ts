export interface Profile {
  name: string;
  title: string;
  subtitle: string;
  jobTitle: string;
  summary: string;
  about: string[];
  email: string;
  agency: string;
  github: string;
  linkedin: string;
  upwork: string;
  cv: string;
}

export interface ProjectLinks {
  ios?: string;
  android?: string;
  huawei?: string;
  web?: string;
  website?: string;
  dashboard?: string;
  swagger?: string;
  /** Built through Agentech: links to agentech.tech. */
  agentech?: string;
}

export interface ProjectSEO {
  title: string;
  description: string;
}

export interface TechnicalChallenge {
  problem: string;
  solution: string;
  result: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  name: string;
  type: string;
  market: string;
  industry?: string;
  tags?: string[];
  metric?: ProjectMetric;
  coverImage?: string;
  tagline?: string;
  heroImage?: string;
  gallery?: ProjectImage[];
  results?: ProjectMetric[];
  shortDescription: string;
  fullDescription: string;
  platforms: string[];
  role: string;
  environments?: string[];
  responsibilities?: string[];
  leadership?: string[];
  techStack: string[];
  technicalChallenges?: TechnicalChallenge[];
  features: string[];
  links: ProjectLinks;
  seo: ProjectSEO;
}

export interface ProjectsData {
  featured: string[];
  projects: Record<string, Project>;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface SkillsData {
  categories: SkillCategory[];
}

export interface Company {
  name: string;
  role: string;
  start: string;
  end: string;
  type: string;
}

export interface TechnicalHighlight {
  id?: string;
  title: string;
  context: string;
  slug?: string;
  problem: string;
  solution: string;
  result: string;
  link?: string;
  featured?: boolean;
}

export interface PublicSample {
  title: string;
  link: string;
  description: string;
  technologies: string[];
}

export interface Testimonial {
  text: string;
  name: string;
  /** Optional: no testimonial in the data carries one yet. */
  role?: string;
  /**
   * True when this client hired Mohamed for more than one project. The single
   * strongest signal on a credibility page — a competitor can copy any claim
   * on this site except a client choosing to come back.
   */
  repeatClient?: boolean;
}

export interface CareerEntry {
  title: string;
  company: string | null;
  industry: string | null;
  location?: string;
  type: "job" | "contract" | "freelance" | "career-break";
  start: string;
  end: string;
  description: string;
  highlights?: string[];
}

export type ContactFormFieldType = "text" | "email" | "select" | "textarea";

export interface ContactFormField {
  id: string;
  label: string;
  type: ContactFormFieldType;
  /**
   * HTML autofill token (WCAG 1.3.5). Only set on fields that map to a real
   * one — name, email, organization. Stage/budget/timeline have no token, and
   * inventing one would make the browser offer the wrong value.
   */
  autocomplete?: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
}

export interface ContactFormConfig {
  endpoint: string;
  heading: string;
  subheading: string;
  successMessage: string;
  errorMessage: string;
  submitLabel: string;
  fields: ContactFormField[];
}
