import type { GitHubProfile, GitHubRepo } from '../types/portfolio';

export type GitHubFetchState =
  | { status: 'loading' }
  | { status: 'loaded'; profile: GitHubProfile | null; repos: GitHubRepo[] }
  | { status: 'not_found'; message: string }
  | { status: 'rate_limited'; message: string }
  | { status: 'error'; message: string };

export async function fetchGitHubData(
  username: string,
  signal?: AbortSignal,
): Promise<GitHubFetchState> {
  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        signal,
        headers: { Accept: 'application/vnd.github+json' },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=8`,
        {
          signal,
          headers: { Accept: 'application/vnd.github+json' },
        },
      ),
    ]);

    if (profileRes.status === 404 || reposRes.status === 404) {
      return {
        status: 'not_found',
        message: `Public GitHub profile "${username}" returned 404 or has no publicly indexed API profile yet. You can still visit the profile URL directly.`,
      };
    }

    if (profileRes.status === 403 || reposRes.status === 403) {
      return {
        status: 'rate_limited',
        message:
          'GitHub public REST API rate limit reached for this IP. Visit github.com/vedantaher200 directly to browse repositories.',
      };
    }

    if (!profileRes.ok || !reposRes.ok) {
      return {
        status: 'error',
        message: `Unable to load live GitHub data (HTTP ${profileRes.status}/${reposRes.status}).`,
      };
    }

    const profile = (await profileRes.json()) as GitHubProfile;
    const repos = (await reposRes.json()) as GitHubRepo[];

    return {
      status: 'loaded',
      profile,
      repos: Array.isArray(repos) ? repos : [],
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    return {
      status: 'error',
      message: 'Network error while querying GitHub public API. Please check your connection.',
    };
  }
}
