import { GitPullRequest, Eye, CheckCircle2, GitMerge, XCircle, type LucideIcon } from 'lucide-react';
import type { PullRequest } from '../types';

export const STATUS_CONFIG: Record<
    PullRequest['status'],
    { label: string; color: string; icon: LucideIcon; glow: string }
> = {
    open: {
        label: 'OPEN',
        color: 'text-green-400',
        icon: GitPullRequest,
        glow: 'shadow-[0_0_8px_rgba(74,222,128,0.4)]',
    },
    review: {
        label: 'IN REVIEW',
        color: 'text-amber-400',
        icon: Eye,
        glow: 'shadow-[0_0_8px_rgba(251,191,36,0.4)]',
    },
    approved: {
        label: 'APPROVED',
        color: 'text-cyan-400',
        icon: CheckCircle2,
        glow: 'shadow-[0_0_8px_rgba(34,211,238,0.4)]',
    },
    merged: {
        label: 'MERGED',
        color: 'text-purple-400',
        icon: GitMerge,
        glow: 'shadow-[0_0_8px_rgba(192,132,252,0.4)]',
    },
    closed: {
        label: 'CLOSED',
        color: 'text-red-400',
        icon: XCircle,
        glow: 'shadow-[0_0_8px_rgba(248,113,113,0.4)]',
    },
};

export const PRIORITY_CONFIG: Record<PullRequest['priority'], { label: string; color: string; bg: string }> = {
    critical: {
        label: 'CRITICAL',
        color: 'text-red-400',
        bg: 'bg-red-900/30 border-red-900/50',
    },
    high: {
        label: 'HIGH',
        color: 'text-orange-400',
        bg: 'bg-orange-900/30 border-orange-900/50',
    },
    routine: {
        label: 'ROUTINE',
        color: 'text-amber-400/80',
        bg: 'bg-amber-950/30 border-amber-900/30',
    },
    low: {
        label: 'LOW',
        color: 'text-amber-600/60',
        bg: 'bg-amber-950/20 border-amber-900/20',
    },
};

export const PRIORITY_ORDER: Record<string, number> = {
    critical: 0,
    high: 1,
    routine: 2,
    low: 3,
};

export const STATUS_ORDER: Record<string, number> = {
    open: 0,
    review: 1,
    approved: 2,
    merged: 3,
    closed: 4,
};

export const ALL_STATUSES: PullRequest['status'][] = ['open', 'review', 'approved', 'merged', 'closed'];

export const ALL_PRIORITIES: PullRequest['priority'][] = ['critical', 'high', 'routine', 'low'];
