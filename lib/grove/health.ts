import { GitHubRepo } from "@/types/repo";
import { classifyRepo } from "@/lib/github/classifier";

export function computeHealthScore(repos: GitHubRepo[]) {
  if (repos.length === 0) return 0;

  const total = repos.reduce((sum, repo) => sum + classifyRepo(repo).vitalityScore, 0);
  return Math.round(total / repos.length);
}
