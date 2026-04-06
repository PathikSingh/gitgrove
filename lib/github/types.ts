import { GitHubRepo, GitHubUserProfile } from "@/types/repo";

interface GitHubRestRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  open_issues_count: number;
  size: number;
  fork: boolean;
  private: boolean;
  archived: boolean;
  default_branch: string;
  html_url: string;
  homepage: string | null;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  topics?: string[];
}

interface GitHubRestProfile {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  followers: number;
  following: number;
  public_repos: number;
}

export function normalizeRepo(repo: GitHubRestRepo): GitHubRepo {
  return {
    id: repo.id,
    name: repo.name,
    fullName: repo.full_name,
    description: repo.description,
    language: repo.language,
    stargazersCount: repo.stargazers_count,
    forksCount: repo.forks_count,
    watchersCount: repo.watchers_count,
    openIssuesCount: repo.open_issues_count,
    size: repo.size,
    isFork: repo.fork,
    isPrivate: repo.private,
    isArchived: repo.archived,
    defaultBranch: repo.default_branch,
    htmlUrl: repo.html_url,
    homepage: repo.homepage,
    createdAt: repo.created_at,
    updatedAt: repo.updated_at,
    pushedAt: repo.pushed_at,
    topics: repo.topics ?? [],
  };
}

export function normalizeProfile(profile: GitHubRestProfile): GitHubUserProfile {
  return {
    login: profile.login,
    name: profile.name,
    bio: profile.bio,
    avatarUrl: profile.avatar_url,
    htmlUrl: profile.html_url,
    followers: profile.followers,
    following: profile.following,
    publicRepos: profile.public_repos,
  };
}
