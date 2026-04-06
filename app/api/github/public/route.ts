import { NextRequest, NextResponse } from "next/server";
import { demoProfile, demoRepos } from "@/lib/github/demo";
import { normalizeProfile, normalizeRepo } from "@/lib/github/types";

const baseHeaders = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
};

function buildHeaders() {
  if (!process.env.GITHUB_SERVER_TOKEN) {
    return baseHeaders;
  }

  return {
    ...baseHeaders,
    Authorization: `Bearer ${process.env.GITHUB_SERVER_TOKEN}`,
  };
}

export async function GET(request: NextRequest) {
  const username = request.nextUrl.searchParams.get("username")?.trim();

  if (!username) {
    return NextResponse.json({ error: "username required" }, { status: 400 });
  }

  if (username.toLowerCase() === "demo") {
    return NextResponse.json({
      repos: demoRepos,
      userProfile: demoProfile,
    });
  }

  try {
    const headers = buildHeaders();
    const [reposResponse, profileResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed&type=owner`, {
        headers,
        next: { revalidate: 900 },
      }),
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 900 },
      }),
    ]);

    if (profileResponse.status === 404 || reposResponse.status === 404) {
      return NextResponse.json({ error: "GitHub user not found" }, { status: 404 });
    }

    if (!reposResponse.ok || !profileResponse.ok) {
      return NextResponse.json(
        { error: "GitHub is rate-limiting or unavailable. Try again in a moment." },
        { status: 502 },
      );
    }

    const [reposPayload, profilePayload] = await Promise.all([reposResponse.json(), profileResponse.json()]);
    const repos = Array.isArray(reposPayload) ? reposPayload.map(normalizeRepo) : [];
    const userProfile = profilePayload?.login ? normalizeProfile(profilePayload) : null;

    return NextResponse.json({
      repos,
      userProfile,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to reach GitHub right now. Please try again shortly." },
      { status: 502 },
    );
  }
}
