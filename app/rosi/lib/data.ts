import type { PullRequest, PullRequestInsert } from '../types';

export const DEFAULT_PRS: PullRequest[] = [
    {
        id: 'pr-001',
        title: 'Fix memory leak in connection pool',
        author: 'alice',
        repository: 'backend-api',
        branch: 'fix-pool-leak',
        target: 'main',
        status: 'merged',
        priority: 'critical',
        additions: 24,
        deletions: 18,
        description: 'Resolved persistent connection leaks under load >500 req/s',
        created_at: '2025-01-08T14:32:00Z',
        updated_at: '2025-01-12T09:15:00Z',
    },
    {
        id: 'pr-002',
        title: 'Add rate limiting middleware',
        author: 'bob',
        repository: 'backend-api',
        branch: 'feat-rate-limit',
        target: 'main',
        status: 'approved',
        priority: 'high',
        additions: 67,
        deletions: 12,
        description: 'Sliding window rate limiter with Redis backend',
        created_at: '2025-01-10T08:45:00Z',
        updated_at: '2025-01-14T16:22:00Z',
    },
    {
        id: 'pr-003',
        title: 'Update TypeScript configs for v5',
        author: 'charlie',
        repository: 'frontend-app',
        branch: 'chore-ts5-configs',
        target: 'main',
        status: 'open',
        priority: 'routine',
        additions: 31,
        deletions: 45,
        description: 'Migrate tsconfig to v5 strict mode defaults',
        created_at: '2025-01-13T11:00:00Z',
        updated_at: '2025-01-13T11:00:00Z',
    },
    {
        id: 'pr-004',
        title: 'Fix auth token expiry handling',
        author: 'dave',
        repository: 'auth-service',
        branch: 'fix-token-expiry',
        target: 'main',
        status: 'review',
        priority: 'critical',
        additions: 15,
        deletions: 8,
        description: 'Token expiry check using strict inequality',
        created_at: '2025-01-14T09:30:00Z',
        updated_at: '2025-01-14T16:22:00Z',
    },
    {
        id: 'pr-005',
        title: 'Add dashboard analytics widget',
        author: 'eve',
        repository: 'frontend-app',
        branch: 'feat-analytics',
        target: 'main',
        status: 'open',
        priority: 'high',
        additions: 142,
        deletions: 3,
        description: 'Real-time metrics widget with chart.js',
        created_at: '2025-01-14T13:00:00Z',
        updated_at: '2025-01-14T13:00:00Z',
    },
    {
        id: 'pr-006',
        title: 'Refactor delta tracking service',
        author: 'frank',
        repository: 'delta-service',
        branch: 'refactor-delta-tracker',
        target: 'main',
        status: 'merged',
        priority: 'high',
        additions: 89,
        deletions: 120,
        description: 'Clean up delta computation logic',
        created_at: '2025-01-09T16:45:00Z',
        updated_at: '2025-01-14T10:30:00Z',
    },
    {
        id: 'pr-007',
        title: 'Fix signal panel rendering bug',
        author: 'alice',
        repository: 'frontend-app',
        branch: 'fix-signal-panel',
        target: 'main',
        status: 'closed',
        priority: 'low',
        additions: 5,
        deletions: 7,
        description: 'Signal panel re-renders on every keystroke',
        created_at: '2025-01-14T17:20:00Z',
        updated_at: '2025-01-14T17:20:00Z',
    },
    {
        id: 'pr-008',
        title: 'Add defense panel metrics endpoint',
        author: 'bob',
        repository: 'defense-api',
        branch: 'feat-defense-metrics',
        target: 'main',
        status: 'open',
        priority: 'high',
        additions: 43,
        deletions: 10,
        description: 'New /api/metrics/defense endpoint for health checks',
        created_at: '2025-01-14T18:00:00Z',
        updated_at: '2025-01-14T18:00:00Z',
    },
    {
        id: 'pr-009',
        title: 'Power grid load balancing v2',
        author: 'charlie',
        repository: 'infrastructure',
        branch: 'feat-power-v2',
        target: 'main',
        status: 'review',
        priority: 'critical',
        additions: 156,
        deletions: 89,
        description: 'Dynamic load balancing with circuit breaker pattern',
        created_at: '2025-01-13T09:15:00Z',
        updated_at: '2025-01-14T16:00:00Z',
    },
    {
        id: 'pr-010',
        title: 'Systems panel dark mode support',
        author: 'dave',
        repository: 'frontend-app',
        branch: 'feat-dark-mode',
        target: 'main',
        status: 'open',
        priority: 'routine',
        additions: 78,
        deletions: 34,
        description: 'CSS variables for dark theme on systems panel',
        created_at: '2025-01-14T23:00:00Z',
        updated_at: '2025-01-14T23:00:00Z',
    },
    {
        id: 'pr-011',
        title: 'Comms panel WebSocket retry logic',
        author: 'eve',
        repository: 'comms-service',
        branch: 'fix-ws-retry',
        target: 'main',
        status: 'open',
        priority: 'high',
        additions: 62,
        deletions: 18,
        description: 'Exponential backoff for WebSocket reconnection',
        created_at: '2025-01-14T21:30:00Z',
        updated_at: '2025-01-14T21:30:00Z',
    },
    {
        id: 'pr-012',
        title: 'Throughput panel data aggregation',
        author: 'frank',
        repository: 'analytics-engine',
        branch: 'feat-aggregation',
        target: 'main',
        status: 'open',
        priority: 'high',
        additions: 134,
        deletions: 45,
        description: 'Pre-compute throughput aggregates for faster rendering',
        created_at: '2025-01-14T23:00:00Z',
        updated_at: '2025-01-14T23:00:00Z',
    },
];

const STORAGE_KEY = 'prs-data';

export function loadPrs(): PullRequest[] {
    const raw: string | null = localStorage.getItem(STORAGE_KEY);
    if (raw) {
        const parsedData = JSON.parse(raw);
        if (Array.from(parsedData)) {
            return parsedData as PullRequest[];
        }
    }
    const saved = [...DEFAULT_PRS];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    return saved;
}

export function upsertPr(data: PullRequestInsert, id?: string): PullRequest | undefined {
    const prs = loadPrs();
    if (id) {
        const idx = prs.findIndex((p) => p.id === id);
        if (idx >= 0) {
            const updated = { ...prs[idx], ...data, updated_at: new Date().toISOString() } as PullRequest;
            prs[idx] = updated;
        } else {
            const newPr = {
                ...data,
                id: crypto.randomUUID(),
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
            } as PullRequest;
            prs.push(newPr);
        }
    } else {
        const newPr = {
            ...data,
            id: crypto.randomUUID(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        } as PullRequest;
        prs.push(newPr);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prs));
    return id ? prs.find((p) => p.id === id) : (data as PullRequest);
}

export function deletePr(id: string): void {
    let prs = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as PullRequest[];
    prs = prs.filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prs));
}

export function updateField(id: string, updates: Partial<PullRequest>): void {
    const prs = loadPrs();
    const idx = prs.findIndex((p) => p.id === id);
    if (idx >= 0) {
        prs[idx] = { ...prs[idx], ...updates, updated_at: new Date().toISOString() } as PullRequest;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(prs));
    }
}
