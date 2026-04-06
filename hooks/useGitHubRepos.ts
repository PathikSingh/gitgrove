"use client";

import { useQuery } from "@tanstack/react-query";
import { mapReposToGrove } from "@/lib/grove/mapper";
import { GroveData } from "@/types/grove";
import { GitHubRepo, GitHubUserProfile } from "@/types/repo";

interface GitHubPublicResponse {
  repos: GitHubRepo[];
  userProfile: GitHubUserProfile | null;
}

async function fetchRepos(username: string): Promise<GroveData> {
  const response = await fetch(`/api/github/public?username=${encodeURIComponent(username)}`);
  if (!response.ok) {
    const error = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(error?.error ?? "Unable to load this grove right now.");
  }

  const data = (await response.json()) as GitHubPublicResponse;
  return mapReposToGrove(username, data.repos, data.userProfile);
}

export function useGitHubRepos(username: string) {
  return useQuery({
    queryKey: ["grove", username],
    queryFn: () => fetchRepos(username),
    enabled: Boolean(username),
  });
}
