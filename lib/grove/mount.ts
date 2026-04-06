import { GitHubRepo } from "@/types/repo";
import { MountType } from "@/types/mount";

const languageToMount: Record<string, MountType> = {
  TypeScript: "fox",
  JavaScript: "fox",
  Python: "tortoise",
  Go: "elk",
  Rust: "wolf",
  "C++": "wolf",
  C: "wolf",
  Ruby: "red-panda",
  Elixir: "red-panda",
  Java: "bear",
  Kotlin: "bear",
};

export function pickMountType(repos: GitHubRepo[], livingCount: number, deadCount: number): MountType {
  if (repos.length < 5) return "rabbit";
  if (repos.length >= 100) return "dragon";
  if (deadCount > livingCount) return "ghost-horse";

  const languageCounts = new Map<string, number>();

  for (const repo of repos) {
    if (!repo.language) continue;
    languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
  }

  const dominantLanguage = [...languageCounts.entries()].sort((left, right) => right[1] - left[1])[0]?.[0];
  return (dominantLanguage && languageToMount[dominantLanguage]) || "fox";
}
