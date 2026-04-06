import { MountType } from "./mount";
import { GitHubRepo, GitHubUserProfile, RepoHealthState } from "./repo";

export interface TreeProps {
  repoId: number;
  repoName: string;
  description: string | null;
  position: [number, number, number];
  trunkHeight: number;
  trunkRadius: number;
  canopyRadius: number;
  canopyColor: string;
  glowColor: string;
  health: RepoHealthState;
  lastActiveDays: number;
  stars: number;
  forks: number;
  language: string | null;
  topics: string[];
  vitalityScore: number;
  repo: GitHubRepo;
}

export interface GravestoneProps {
  repoId: number;
  repoName: string;
  position: [number, number, number];
  scale: number;
  stoneColor: string;
  epitaph: string;
  causeOfDeath: string;
  yearsDormant: number;
  dependents: number;
  health: Extract<RepoHealthState, "dead" | "archived">;
  repo: GitHubRepo;
}

export interface GroveStats {
  totalRepos: number;
  livingRepos: number;
  deadRepos: number;
  archivedRepos: number;
  thrivingRepos: number;
  dyingRepos: number;
  totalStars: number;
  healthScore: number;
  topLanguage: string | null;
}

export interface WeatherData {
  mood: "clear" | "mist" | "storm";
  windStrength: number;
  fireflyCount: number;
}

export interface GroveData {
  username: string;
  profile: GitHubUserProfile | null;
  repos: GitHubRepo[];
  forestTrees: TreeProps[];
  graveyardStones: GravestoneProps[];
  stats: GroveStats;
  mountType: MountType;
  weather: WeatherData;
}
