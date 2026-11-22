export type PullRequest = {
    id: string;
    title: string;
    number: number;
    author: string;
    repository: string;
    branch: string;
    target: string;
    status: 'open' | 'review' | 'approved' | 'merged' | 'closed';
    priority: 'critical' | 'high' | 'routine' | 'low';
    additions: number;
    deletions: number;
    description: string | null;
    created_at: string;
    updated_at: string;
    /** Only present when backed by real GitHub data: the PR's web URL. */
    url?: string;
};

export type PullRequestInsert = Omit<PullRequest, 'id' | 'created_at' | 'updated_at'>;

export type SortField = 'created_at' | 'priority' | 'status';
export type SortDir = 'asc' | 'desc';

export type SystemStatus = 'secure' | 'warning';
