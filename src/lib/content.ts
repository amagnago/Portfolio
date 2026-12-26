import profileJson from "../data/profile.json";
import gamesJson from "../data/games.json";
import modelsJson from "../data/models.json";
import experienceJson from "../data/experience.json";
import skillsJson from "../data/skills.json";

export type SocialId = "github" | "linkedin" | "itch" | "twitter" | "discord" | "email";

export interface Social {
  id: SocialId;
  label: string;
  url: string;
}

export interface Game {
  id: string;
  title: string;
  genre: string;
  status: string;
  tagline: string;
  role: string;
  technologies: string[];
  cover: string;
  /** "art": full key art, shown cropped. "logo": transparent logo, shown over gameplay. */
  coverStyle: "art" | "logo";
  /** "contain" shows art that isn't 16:9 whole, over a blurred copy of itself. */
  coverFit?: "contain";
  videos: string[];
  /** Stills: shown on hover when there are no videos, and in the details window. */
  screenshots?: string[];
  /** Heading above the highlights. Defaults to "What I built". */
  highlightsTitle?: string;
  highlights: string[];
  links: { github?: string; itch?: string; steam?: string; trailer?: string };
}

export interface Model3D {
  id: string;
  name: string;
  description: string;
  file: string;
  thumbnail: string;
  tags: string[];
  previews: { name: string; src: string }[];
}

export interface Job {
  role: string;
  company: string;
  period: string;
  type: string;
  summary: string;
  points: string[];
}

export const profile = profileJson as Omit<typeof profileJson, "socials"> & { socials: Social[] };
export const games = gamesJson.games as Game[];
export const models = modelsJson.models as Model3D[];
export const experience = experienceJson.experience as Job[];
export const education = experienceJson.education;
export const skillGroups = skillsJson.groups;

/** Prefixes public asset paths with Vite's base URL (/Portfolio/ on GitHub Pages). */
export const asset = (path: string): string =>
  path.startsWith("/") ? import.meta.env.BASE_URL + path.slice(1) : path;

export const NAV = [
  { id: "games", label: "Games" },
  { id: "experience", label: "Experience" },
  { id: "feedback", label: "Feedback" },
  { id: "models", label: "3D Art" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
