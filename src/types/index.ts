export type ProjectCategory =
  | "All"
  | "GenAI"
  | "ML"
  | "Full-Stack"
  | "Blockchain"
  | "Team Project";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  codename?: string;
  hook: string;
  categories: ProjectCategory[];
  metrics: ProjectMetric[];
  bullets: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  isTeamProject?: boolean;
  teamMembers?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  type: string;
  period: string;
  bullets: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface AchievementItem {
  title: string;
  description: string;
  category: "Publication" | "Competition" | "Leadership";
  badge?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  display: string;
  icon: string;
}
