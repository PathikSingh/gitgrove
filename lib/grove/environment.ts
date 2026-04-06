import { GitHubRepo } from "@/types/repo";
import { WeatherData } from "@/types/grove";
import { computeHealthScore } from "./health";

export function deriveWeather(repos: GitHubRepo[]): WeatherData {
  const healthScore = computeHealthScore(repos);
  const openIssues = repos.reduce((sum, repo) => sum + repo.openIssuesCount, 0);

  if (openIssues > 180) {
    return { mood: "storm", windStrength: 1, fireflyCount: 48 };
  }

  if (healthScore < 90) {
    return { mood: "mist", windStrength: 0.45, fireflyCount: 92 };
  }

  return { mood: "clear", windStrength: 0.25, fireflyCount: 160 };
}
