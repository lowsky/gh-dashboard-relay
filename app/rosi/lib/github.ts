/**
 * Tiny GitHub REST client for the rosi path.
 *
 * The point of this path: no GraphQL client at all – plain fetch()
 * in server components, mapped to the display types the (client)
 * components already understand.
 *
 * Server-side only! The token comes from the access_token cookie and
 * must never be handed to the client.
 */

const GITHUB_API_BASE = 'https://api.github.com';
const API_VERSION = '2022-11-28';

export class GitHubError extends Error {
    constructor(
        message: string,
        readonly status?: number
    ) {
        super(message);
        this.name = 'GitHubError';
    }
}

// Only the fields we actually use – keep this lean.
export interface GitHubUser {
    login: string;
    html_url?: string;
}

export interface GitHubRepo {
    id: number;
    name: string;
    full_name: string;
    description: string | null;
    fork: boolean;
    language: string | null;
    open_issues_count: number;
    stargazers_count: number;
    default_branch: string;
    pushed_at: string;
    html_url: string;
}

export interface GitHubPull {
    id: number;
    number: number;
    title: string;
    state: 'open' | 'closed';
    draft: boolean;
    merged_at: string | null;
    mergeable_state: string;
    user: GitHubUser | null;
    body: string | null;
    additions: number;
    deletions: number;
    head: { ref: string };
    base: { ref: string };
    created_at: string;
    updated_at: string;
    html_url: string;
}

export interface GitHubBranch {
    name: string;
}

export interface GitHubRateLimit {
    core: { limit: number; remaining: number; reset: number };
    search: { limit: number; remaining: number; reset: number };
}

async function gh<T>(token: string | undefined, path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(`${GITHUB_API_BASE}${path}`, {
        ...init,
        // A dashboard is a live view: never serve stale GitHub data.
        cache: 'no-store',
        headers: {
            accept: 'application/vnd.github+json',
            'x-github-api-version': API_VERSION,
            ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
    });
    if (!res.ok) {
        throw new GitHubError(`GitHub API responded with ${res.status} for ${path}`, res.status);
    }
    return (await res.json()) as T;
}

export function getUserRepos(token: string, login: string): Promise<GitHubRepo[]> {
    return gh(token, `/users/${login}/repos?per_page=100&sort=updated`);
}

export function getPullRequests(
    token: string,
    owner: string,
    repo: string,
    state: 'open' | 'closed' | 'all' = 'all'
): Promise<GitHubPull[]> {
    return gh(
        token,
        `/repos/${owner}/${repo}/pulls?state=${state}&per_page=100&sort=updated&direction=desc`
    );
}

export function getBranches(token: string, owner: string, repo: string): Promise<GitHubBranch[]> {
    return gh(token, `/repos/${owner}/${repo}/branches?per_page=100`);
}

export async function getRateLimit(token: string | undefined): Promise<GitHubRateLimit> {
    const res = await fetch(`${GITHUB_API_BASE}/rate_limit`, {
        cache: 'no-store',
        headers: {
            accept: 'application/vnd.github+json',
            'x-github-api-version': API_VERSION,
            ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
    });
    if (!res.ok) {
        throw new GitHubError(`GitHub API responded with ${res.status} for /rate_limit`, res.status);
    }
    const data = (await res.json()) as { resources: GitHubRateLimit };
    return data.resources;
}
