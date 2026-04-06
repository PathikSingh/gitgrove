import { classifyRepo } from "@/lib/github/classifier";
import { hashString, phyllotaxis } from "@/lib/utils/math";
import { GitHubRepo, GitHubUserProfile } from "@/types/repo";
import { GravestoneProps, GroveData, GroveStats, TreeProps } from "@/types/grove";
import { computeHealthScore } from "./health";
import { deriveWeather } from "./environment";
import { generateEpitaph } from "./epitaphs";
import { pickMountType } from "./mount";

const treePalette: Record<string, { canopy: string; glow: string }> = {
  thriving: { canopy: "#66c66d", glow: "#8ef5a7" },
  growing: { canopy: "#4ea560", glow: "#78e58f" },
  resting: { canopy: "#889f68", glow: "#c0d199" },
  dying: { canopy: "#c48d43", glow: "#e5b36b" },
  dead: { canopy: "#67717c", glow: "#91a0ad" },
  archived: { canopy: "#6b7081", glow: "#8a92a0" },
};

export function mapReposToGrove(username: string, repos: GitHubRepo[], profile: GitHubUserProfile | null): GroveData {
  const forestTrees: TreeProps[] = [];
  const graveyardStones: GravestoneProps[] = [];

  const livingRepos: GitHubRepo[] = [];
  const deadRepos: GitHubRepo[] = [];
  let archivedRepos = 0;
  let thrivingRepos = 0;
  let dyingRepos = 0;

  repos
    .slice()
    .sort((left, right) => {
      const leftRank = left.stargazersCount + left.forksCount * 2;
      const rightRank = right.stargazersCount + right.forksCount * 2;
      return rightRank - leftRank;
    })
    .forEach((repo, index) => {
      const classification = classifyRepo(repo);
      const colors = treePalette[classification.state];

      if (classification.state === "dead" || classification.state === "archived") {
        const [x, z] = phyllotaxis(index, 3.1);
        const seed = hashString(repo.fullName);
        graveyardStones.push({
          repoId: repo.id,
          repoName: repo.name,
          position: [x * 0.82, 0, -32 - Math.abs(z)],
          scale: 1 + Math.min(repo.stargazersCount / 60, 0.85),
          stoneColor: classification.state === "archived" ? "#808a94" : "#69727d",
          epitaph: generateEpitaph(seed),
          causeOfDeath: classification.causeOfDeath ?? "Faded into the commit mist",
          yearsDormant: Number((classification.lastActiveDays / 365).toFixed(1)),
          dependents: Math.max(0, Math.round(repo.watchersCount * 0.4 + repo.forksCount * 0.7)),
          health: classification.state,
          repo,
        });
        deadRepos.push(repo);
        if (classification.state === "archived") archivedRepos += 1;
        return;
      }

      const [x, z] = phyllotaxis(index, 4.4);
      const trunkHeight = 2.4 + Math.min(repo.size / 900, 3.5) + repo.stargazersCount * 0.05;
      const canopyRadius = 1.2 + Math.min(classification.vitalityScore / 120, 3.2);

      forestTrees.push({
        repoId: repo.id,
        repoName: repo.name,
        description: repo.description,
        position: [x, 0, 34 + Math.abs(z)],
        trunkHeight,
        trunkRadius: 0.26 + Math.min(repo.forksCount / 60, 0.42),
        canopyRadius,
        canopyColor: colors.canopy,
        glowColor: colors.glow,
        health: classification.state,
        lastActiveDays: classification.lastActiveDays,
        stars: repo.stargazersCount,
        forks: repo.forksCount,
        language: repo.language,
        topics: repo.topics,
        vitalityScore: classification.vitalityScore,
        repo,
      });
      livingRepos.push(repo);

      if (classification.state === "thriving") thrivingRepos += 1;
      if (classification.state === "dying") dyingRepos += 1;
    });

  const languageCount = new Map<string, number>();

  for (const repo of repos) {
    if (!repo.language) continue;
    languageCount.set(repo.language, (languageCount.get(repo.language) ?? 0) + 1);
  }

  const stats: GroveStats = {
    totalRepos: repos.length,
    livingRepos: livingRepos.length,
    deadRepos: deadRepos.length,
    archivedRepos,
    thrivingRepos,
    dyingRepos,
    totalStars: repos.reduce((sum, repo) => sum + repo.stargazersCount, 0),
    healthScore: computeHealthScore(repos),
    topLanguage: [...languageCount.entries()].sort((left, right) => right[1] - left[1])[0]?.[0] ?? null,
  };

  return {
    username,
    profile,
    repos,
    forestTrees,
    graveyardStones,
    stats,
    mountType: pickMountType(repos, livingRepos.length, deadRepos.length),
    weather: deriveWeather(repos),
  };
}
