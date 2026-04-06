import { GroveData } from "@/types/grove";
import { hashString, phyllotaxis } from "@/lib/utils/math";

export function buildOptimisticGrove(username: string): GroveData {
  const seed = hashString(username);
  const placeholderCount = 18 + (seed % 10);

  const forestTrees = Array.from({ length: placeholderCount }, (_, index) => {
    const [x, z] = phyllotaxis(index, 4.1);
    const vitality = 90 + ((seed + index * 17) % 80);
    return {
      repoId: seed + index,
      repoName: `loading-${index + 1}`,
      description: "Pulling branches from GitHub...",
      position: [x, 0, 32 + Math.abs(z)] as [number, number, number],
      trunkHeight: 2.5 + (index % 4) * 0.35,
      trunkRadius: 0.3,
      canopyRadius: 1.5 + (index % 5) * 0.18,
      canopyColor: index % 3 === 0 ? "#63c978" : "#7bb668",
      glowColor: "#93e9aa",
      health: "growing" as const,
      lastActiveDays: 0,
      stars: 0,
      forks: 0,
      language: null,
      topics: [],
      vitalityScore: vitality,
      repo: {
        id: seed + index,
        name: `loading-${index + 1}`,
        fullName: `${username}/loading-${index + 1}`,
        description: "Pulling branches from GitHub...",
        language: null,
        stargazersCount: 0,
        forksCount: 0,
        watchersCount: 0,
        openIssuesCount: 0,
        size: 0,
        isFork: false,
        isPrivate: false,
        isArchived: false,
        defaultBranch: "main",
        htmlUrl: "#",
        homepage: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        pushedAt: new Date().toISOString(),
        topics: [],
      },
    };
  });

  return {
    username,
    profile: null,
    repos: forestTrees.map((tree) => tree.repo),
    forestTrees,
    graveyardStones: [],
    stats: {
      totalRepos: placeholderCount,
      livingRepos: placeholderCount,
      deadRepos: 0,
      archivedRepos: 0,
      thrivingRepos: Math.floor(placeholderCount / 3),
      dyingRepos: 0,
      totalStars: 0,
      healthScore: 100,
      topLanguage: null,
    },
    mountType: placeholderCount > 20 ? "fox" : "rabbit",
    weather: { mood: "clear", windStrength: 0.3, fireflyCount: 90 },
  };
}
