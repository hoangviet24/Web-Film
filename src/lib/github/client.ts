import { GITHUB_API, PRODUCT } from "@/lib/constants";
import type { GitHubErrorKind, GitHubResult } from "./types";

function buildHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": `FluentMediaPlayerWebsite/1.0 (+${PRODUCT.repoUrl})`,
  };

  // Server-only optional token to raise GitHub API rate limits without exposing secrets to clients.
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

export async function fetchGitHubJson<T>(
  url: string,
  parser: { safeParse: (input: unknown) => { success: true; data: T } | { success: false; error: { message: string } } },
  revalidateSeconds: number = GITHUB_API.revalidateSeconds,
): Promise<GitHubResult<T>> {
  let response: Response;

  try {
    response = await fetch(url, {
      headers: buildHeaders(),
      next: { revalidate: revalidateSeconds },
      signal: AbortSignal.timeout(8000),
    });
  } catch (error) {
    const message =
      error instanceof Error && error.name === "TimeoutError"
        ? "GitHub API request timed out."
        : "Unable to reach GitHub right now.";
    return {
      ok: false,
      error: { kind: "network", message },
    };
  }

  if (!response.ok) {
    const remaining = response.headers.get("x-ratelimit-remaining");
    let kind: GitHubErrorKind = "http_error";
    let message = `GitHub API responded with status ${response.status}.`;

    if (response.status === 404) {
      kind = "not_found";
      message = "The requested GitHub resource or release was not found.";
    } else if (
      response.status === 429 ||
      (response.status === 403 && remaining === "0")
    ) {
      kind = "rate_limit";
      message = "GitHub API rate limit reached. Please try again shortly.";
    }

    return {
      ok: false,
      error: { kind, message, status: response.status },
    };
  }

  let json: unknown;
  try {
    json = await response.json();
  } catch {
    return {
      ok: false,
      error: {
        kind: "invalid_response",
        message: "GitHub API returned malformed JSON.",
      },
    };
  }

  const parsed = parser.safeParse(json);
  if (!parsed.success) {
    return {
      ok: false,
      error: {
        kind: "invalid_response",
        message: "GitHub API response did not match the expected schema.",
      },
    };
  }

  return { ok: true, data: parsed.data };
}
