import { clamp } from "@/lib/utils/math";
import { GitHubRepo, RepoClassification } from "@/types/repo";

const DAY = 1000 * 60 * 60 * 24;

function daysSince(dateString: string) {
  return Math.max(0, Math.floor((Date.now() - new Date(dateString).getTime()) / DAY));
}

export function classifyRepo(repo: GitHubRepo): RepoClassification {
  const lastActiveDays = daysSince(repo.pushedAt);
  const socialLift = repo.stargazersCount * 2 + repo.forksCount * 3 + repo.watchersCount;
  const issueDrag = repo.openIssuesCount * 1.25;
  const freshnessBoost = clamp(220 - lastActiveDays, 0, 220);
  const vitalityScore = clamp(
    Math.round(freshnessBoost + socialLift - issueDrag + Math.min(repo.size / 6, 40)),
    0,
    300,
  );

  if (repo.isArchived) {
    return {
      state: "archived",
      lastActiveDays,
      vitalityScore,
      causeOfDeath: "Archived intentionally",
    };
  }

  if (lastActiveDays <= 25 && vitalityScore >= 120) {
    return { state: "thriving", lastActiveDays, vitalityScore, causeOfDeath: null };
  }

  if (lastActiveDays <= 80) {
    return { state: "growing", lastActiveDays, vitalityScore, causeOfDeath: null };
  }

  if (lastActiveDays <= 180) {
    return { state: "resting", lastActiveDays, vitalityScore, causeOfDeath: null };
  }

  if (lastActiveDays <= 365) {
    return {
      state: "dying",
      lastActiveDays,
      vitalityScore,
      causeOfDeath: "Neglected after a promising season",
    };
  }

  return {
    state: "dead",
    lastActiveDays,
    vitalityScore,
    causeOfDeath: repo.openIssuesCount > 10 ? "Buried under unresolved issues" : "Silence for too long",
  };
}
