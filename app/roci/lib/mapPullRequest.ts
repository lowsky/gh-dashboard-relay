import type { PullRequest, SystemStatus } from '../types';
import type { GitHubPull } from './github';

/**
 * Maps a GitHub REST pull request onto the display type the
 * roci components understand.
 *
 * GitHub has no "priority" – we derive a rough one from the diff
 * size. That is a heuristic, not a fact.
 */
export function toDisplayPull(pr: GitHubPull, repository: string): PullRequest {
    const diff = pr.additions + pr.deletions;
    const priority: PullRequest['priority'] = diff > 400 ? 'high' : diff < 30 ? 'low' : 'routine';

    console.log(pr);

    return {
        id: String(pr.id),
        title: pr.title,
        author: pr.user?.login ?? 'unknown',
        repository,
        branch: pr.head.ref,
        target: pr.base.ref,
        number: pr.number,
        status:
            pr.merged_at != null
                ? 'merged'
                : pr.state === 'closed'
                  ? 'closed'
                  : pr.draft
                    ? 'review'
                    : pr.mergeable_state === 'stable'
                      ? 'approved'
                      : 'open',
        priority,
        additions: pr.additions,
        deletions: pr.deletions,
        description: pr.body ?? null,
        created_at: pr.created_at,
        updated_at: pr.updated_at,
        url: pr.html_url,
    };
}

/**
 * Are any open pulls failing/unstable CI? Drives the DEFENSES panel.
 */
export function deriveCiStatus(pulls: GitHubPull[]): SystemStatus {
    const failing = ['checks_failed', 'unstable', 'dirty', 'blocked'];
    return pulls.some((pr) => !pr.merged_at && failing.includes(pr.mergeable_state)) ? 'warning' : 'secure';
}

/**
 * Pulls touched per day, oldest → newest, for the last `days` days.
 * Drives the THROUGHPUT panel with real activity.
 */
export function buildActivity(pulls: GitHubPull[], days = 30): number[] {
    const buckets = new Array<number>(days).fill(0);
    const now = Date.now();
    for (const pr of pulls) {
        const ageDays = Math.floor((now - new Date(pr.updated_at).getTime()) / 86_400_000);
        if (ageDays >= 0 && ageDays < days) {
            buckets[days - 1 - ageDays] += 1;
        }
    }
    return buckets;
}
