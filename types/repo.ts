export type RepoHealthState =
  | "thriving"
  | "growing"
  | "resting"
  | "dying"
  | "dead"
  | "archived";

export interface GitHubRepo {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  watchersCount: number;
  openIssuesCount: number;
  size: number;
  isFork: boolean;
  isPrivate: boolean;
  isArchived: boolean;
  defaultBranch: string;
  htmlUrl: string;
  homepage: string | null;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  topics: string[];
}

export interface GitHubUserProfile {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string;
  htmlUrl: string;
  followers: number;
  following: number;
  publicRepos: number;
}

export interface RepoClassification {
  state: RepoHealthState;
  lastActiveDays: number;
  vitalityScore: number;
  causeOfDeath: string | null;
}
